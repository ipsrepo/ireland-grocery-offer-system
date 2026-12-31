const AppError = require('../utils/appError');

const promotionFilters = {
    multi_buy: `(promotion_group = 'MULTI_BUY' OR offer_category = 'MULTI_BUY'
        OR offer_mechanic = 'MULTI_BUY')`,
    price_reduced: `(
        promotion_group IN ('PRICE_REDUCTION', 'HALF_PRICE', 'SAVE_AMOUNT', 'LOYALTY_PRICE', 'BUNDLE_OFFER')
        OR (
            promotion_group IS NULL
            AND (
                offer_category IN ('PRICE_REDUCTION', 'HALF_PRICE', 'SAVE_AMOUNT', 'LOYALTY_PRICE', 'BUNDLE_OFFER')
                OR offer_mechanic IN ('PRICE_REDUCTION', 'LOYALTY_PRICE')
            )
        )
    )`,
    loyalty: `(promotion_group = 'LOYALTY_PRICE' OR offer_mechanic = 'LOYALTY_PRICE'
        OR LOWER(loyalty_required) IN ('true','yes','1'))`,
};

function filters(query) {
    const values = [];
    const conditions = [];
    function bind(value) {
        values.push(value);
        return '$' + values.length;
    }

    if (query.retailer) conditions.push('retailer = ' + bind(query.retailer));
    if (query.category) conditions.push('category = ' + bind(query.category));
    if (Object.hasOwn(promotionFilters, query.offer_type)) {
        conditions.push(promotionFilters[query.offer_type]);
    }

    if (query.max_price !== undefined && query.max_price !== '') {
        const price = Number(query.max_price);
        if (!Number.isFinite(price) || price < 0) {
            throw new AppError('Invalid maximum price.', 400);
        }
        conditions.push('price <= ' + bind(price));
    }

    if (query.q) {
        const term = bind('%' + String(query.q).trim() + '%');
        conditions.push(`(product_name ILIKE ${term} OR retailer ILIKE ${term}
            OR category ILIKE ${term} OR offer_description ILIKE ${term})`);
    }
    return { conditions, values };
}

module.exports = {
    filters,
    defaultSort: 'retailer_rank, retailer ASC NULLS LAST, id ASC',
    sorts: {
        price_asc: 'price ASC NULLS LAST, id',
        price_desc: 'price DESC NULLS LAST, id',
        discount: 'discount_percent DESC NULLS LAST, id',
        ending: 'end_date ASC NULLS LAST, id',
        name: 'product_name ASC NULLS LAST, id',
    },
};
