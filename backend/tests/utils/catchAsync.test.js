const test = require('node:test');
const assert = require('node:assert/strict');
const catchAsync = require('../../utils/catchAsync');

test('forwards exceptions and rejected promises', async () => {
    const error = new Error('Failure');
    for (const fn of [() => { throw error; }, () => Promise.reject(error)]) {
        let forwarded;
        await catchAsync(fn)({}, {}, err => { forwarded = err; });
        assert.equal(forwarded, error);
    }
});
