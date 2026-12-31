const test = require('node:test');
const assert = require('node:assert/strict');
const AppError = require('../../utils/appError');
const handler = require('../../controllers/errorController');
const { invoke } = require('../helpers/http');

test('operational errors preserve the frontend error contract', async () => {
    const response = await invoke(handler.bind(null, new AppError('Invalid', 400)));
    assert.equal(response.statusCode, 400);
    assert.deepEqual(response.body, { error: 'Invalid' });
});

test('duplicate values do not expose database details', async () => {
    const response = await invoke(handler.bind(null, { code: '23505', detail: 'private' }));
    assert.equal(response.statusCode, 409);
    assert.deepEqual(response.body, { error: 'Record already exists.' });
});
