CREATE TABLE IF NOT EXISTS offers (
  id BIGSERIAL PRIMARY KEY,
  retailer TEXT,
  product_name TEXT,
  category TEXT,
  offer_description TEXT,
  price NUMERIC(12, 2),
  original_price NUMERIC(12, 2),
  discount_percent NUMERIC(6, 2),
  start_date DATE,
  end_date DATE,
  image_url TEXT,
  product_id TEXT,
  brand TEXT,
  product_description TEXT,
  pack_size TEXT,
  pack_unit TEXT,
  barcode TEXT,
  product_url TEXT,
  currency TEXT,
  current_price NUMERIC(12, 2),
  loyalty_price NUMERIC(12, 2),
  promotion_type TEXT,
  offer_mechanic TEXT,
  offer_category TEXT,
  minimum_quantity INTEGER,
  bundle_price NUMERIC(12, 2),
  loyalty_required TEXT,
  loyalty_program TEXT,
  offer_conditions TEXT,
  offer_status TEXT,
  collected_at TIMESTAMPTZ,
  source_url TEXT,
  price_source TEXT,
  promotion_access_type TEXT,
  promotion_group TEXT,
  is_active_offer TEXT,
  product_match_group_id TEXT,
  data_quality_status TEXT,
  source_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  imported_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE offers ADD COLUMN IF NOT EXISTS product_id TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS brand TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS product_description TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS pack_size TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS pack_unit TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS barcode TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS product_url TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS currency TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS current_price NUMERIC(12, 2);
ALTER TABLE offers ADD COLUMN IF NOT EXISTS loyalty_price NUMERIC(12, 2);
ALTER TABLE offers ADD COLUMN IF NOT EXISTS promotion_type TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS offer_mechanic TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS offer_category TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS minimum_quantity INTEGER;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS bundle_price NUMERIC(12, 2);
ALTER TABLE offers ADD COLUMN IF NOT EXISTS loyalty_required TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS loyalty_program TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS offer_conditions TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS offer_status TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS collected_at TIMESTAMPTZ;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS source_url TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS price_source TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS promotion_access_type TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS promotion_group TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS is_active_offer TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS product_match_group_id TEXT;
ALTER TABLE offers ADD COLUMN IF NOT EXISTS data_quality_status TEXT;

CREATE INDEX IF NOT EXISTS offers_retailer_idx ON offers (retailer);
CREATE INDEX IF NOT EXISTS offers_category_idx ON offers (category);
CREATE INDEX IF NOT EXISTS offers_end_date_idx ON offers (end_date);
CREATE INDEX IF NOT EXISTS offers_product_name_search_idx ON offers USING GIN (to_tsvector('simple', COALESCE(product_name, '')));

CREATE TABLE IF NOT EXISTS import_runs (
  id BIGSERIAL PRIMARY KEY,
  source_file TEXT NOT NULL,
  rows_imported INTEGER NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS offers_price_idx ON offers (price);
CREATE INDEX IF NOT EXISTS offers_retailer_discount_idx ON offers (retailer, discount_percent DESC);
CREATE INDEX IF NOT EXISTS offers_match_group_idx ON offers (product_match_group_id);

CREATE TABLE IF NOT EXISTS price_history (LIKE offers INCLUDING DEFAULTS);
ALTER TABLE price_history ADD COLUMN IF NOT EXISTS observation_key TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS price_history_observation_idx ON price_history(observation_key);
CREATE INDEX IF NOT EXISTS price_history_date_idx ON price_history(collected_at);
CREATE INDEX IF NOT EXISTS price_history_product_idx ON price_history(retailer, product_id, collected_at);
