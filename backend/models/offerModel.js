const pool = require('../config/database');
const features = require('./offerFilters');

const ACTIVE = `(end_date IS NULL OR end_date >= CURRENT_DATE)
    AND (start_date IS NULL OR start_date <= CURRENT_DATE)
    AND LOWER(is_active_offer) IN ('true','yes','1')`;
const COLUMNS = `id, retailer, product_name, category, offer_description, price, original_price,
        discount_percent, start_date, end_date, image_url, product_id, brand,
        product_description, pack_size, pack_unit, barcode, product_url, currency,
        current_price, loyalty_price, promotion_type, offer_mechanic, offer_category,
        minimum_quantity, bundle_price, loyalty_required, loyalty_program,
        offer_conditions, offer_status, collected_at, source_url, price_source,
        promotion_access_type, promotion_group, is_active_offer,
        product_match_group_id, data_quality_status,
        jsonb_build_object('pricing_price_per_unit_text', source_data->>'pricing_price_per_unit_text') AS source_data`;

exports.resource = 'Offer';
exports.features = features;

exports.findById = async (id) => {
    const { rows } = await pool.query('SELECT * FROM offers WHERE id = $1', [id]);
    return rows[0];
};

function offerSource(where, order) {
    if (order !== features.defaultSort) return `offers ${where}`;

    return `(
        SELECT offers.*,
            ROW_NUMBER() OVER (
                PARTITION BY retailer
                ORDER BY discount_percent DESC NULLS LAST, product_name ASC NULLS LAST, id ASC
            ) AS retailer_rank
        FROM offers ${where}
    ) ranked`;
}

exports.find = async ({ filters, order, limit, offset }) => {
    const { conditions, values } = filters;
    const where = 'WHERE ' + [ACTIVE, ...conditions].join(' AND ');
    const count = await pool.query(`SELECT COUNT(*)::int AS total FROM offers ${where}`, values);
    const { rows } = await pool.query(
        `SELECT ${COLUMNS}
         FROM ${offerSource(where, order)}
         ORDER BY ${order}
         LIMIT $${values.length + 1} OFFSET $${values.length + 2}`,
        [...values, limit, offset],
    );
    return { rows, total: count.rows[0].total };
};

exports.getFilters = async () => {
    const [retailers, categories] = await Promise.all([
      pool.query(`SELECT DISTINCT retailer AS value FROM offers
        WHERE retailer IS NOT NULL AND ${ACTIVE}
        ORDER BY retailer`),
      pool.query(`SELECT DISTINCT category AS value FROM offers
        WHERE category IS NOT NULL AND ${ACTIVE}
        ORDER BY category`),
    ]);
    return {
      retailers: retailers.rows.map((row) => row.value),
      categories: categories.rows.map((row) => row.value),
    };
};

exports.getSummary = async () => {
    const { rows } = await pool.query(`
      SELECT COUNT(*)::int AS total_offers,
        COUNT(DISTINCT retailer)::int AS retailer_count,
        COUNT(DISTINCT category)::int AS category_count,
        ROUND(AVG(discount_percent)::numeric, 0) AS average_discount,
        MAX(imported_at) AS last_updated
      FROM offers
      WHERE ${ACTIVE}
    `);
    return rows[0];
};

exports.getRecommendations = async ({ category, retailer, budget }) => {
    const { rows } = await pool.query(
        `SELECT id, product_name, retailer, category, price, image_url,
            discount_percent, offer_description, promotion_group, loyalty_required,
            minimum_quantity, bundle_price, pack_size, pack_unit,
            jsonb_build_object('pricing_price_per_unit_text',
                source_data->>'pricing_price_per_unit_text') AS source_data,
            ROUND((
                0.40 * CASE WHEN category = $1 AND $1 <> '' THEN 1 ELSE 0 END +
                0.35 * LEAST(100, GREATEST(0, COALESCE(discount_percent,0))) / 100 +
                0.25 * (1 - price / $3::numeric)
            )::numeric, 4) AS score
         FROM offers
         WHERE price >= 0 AND price <= $3 AND ($2 = '' OR retailer = $2)
           AND ${ACTIVE}
         ORDER BY score DESC, id
         LIMIT 12`,
        [category, retailer, budget],
    );
    return rows;
};
