const test = require('node:test');
const assert = require('node:assert/strict');
const pool = require('../../config/database');
const { getAllOffers } = require('../../controllers/offerController');

async function captureListOffers(query) {
  const calls = [];
  const originalQuery = pool.query;
  pool.query = async (sql, values) => {
    calls.push({ sql, values });
    return calls.length === 1 ? { rows: [{ total: 0 }] } : { rows: [] };
  };

  try {
    let responseBody;
    await getAllOffers({ query }, { json(body) { responseBody = body; } }, (error) => {
      throw error;
    });
    return { calls, responseBody };
  } finally {
    pool.query = originalQuery;
  }
}

test('default offer ordering interleaves retailers across pages', async () => {
  const { calls } = await captureListOffers({ page: '1', limit: '24' });
  const listQuery = calls[1].sql;

  assert.match(listQuery, /ROW_NUMBER\(\) OVER\s*\(\s*PARTITION BY retailer/);
  assert.match(listQuery, /ORDER BY retailer_rank, retailer ASC/);
});

test('offer type filters query multi-buy and reduced-price promotions', async () => {
  const multiBuy = await captureListOffers({ offer_type: 'multi_buy' });
  const priceReduced = await captureListOffers({ offer_type: 'price_reduced' });

  assert.match(multiBuy.calls[0].sql, /promotion_group = 'MULTI_BUY'/);
  assert.match(priceReduced.calls[0].sql, /promotion_group IN \('PRICE_REDUCTION', 'HALF_PRICE', 'SAVE_AMOUNT'/);
  assert.match(priceReduced.calls[0].sql, /offer_mechanic IN \('PRICE_REDUCTION', 'LOYALTY_PRICE'\)/);
});
