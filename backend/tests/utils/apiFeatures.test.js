const test = require('node:test');
const assert = require('node:assert/strict');
const APIFeatures = require('../../utils/apiFeatures');
const options = require('../../models/offerFilters');

test('SQL uses bound filters and allowlisted sort expressions', () => {
    const input = { retailer: 'Tesco', q: 'milk', max_price: '5', sort: 'constructor' };
    const { query } = new APIFeatures(input, options).filter().sort().limit().pagination();
    assert.deepEqual(query.filters.values, ['Tesco', 5, '%milk%']);
    assert.equal(query.order, options.defaultSort);
    assert.equal(query.limit, 24);
    assert.equal(query.offset, 0);
});
