const test = require('node:test');
const assert = require('node:assert/strict');
const factory = require('../../controllers/handlerFactory');
const { invoke } = require('../helpers/http');

test('getAll passes bounded pagination and returns total pages', async () => {
    const Model = {
        async find(query) {
            assert.equal(query.limit, 60);
            assert.equal(query.offset, 60);
            return { rows: [1], total: 61 };
        },
    };
    const res = await invoke(factory.getAll(Model), { query: { page: 2, limit: 500 } });
    assert.deepEqual(res.body.pagination, { page: 2, limit: 60, total: 61, pages: 2 });
});

test('missing and invalid records reach the global error handler', async () => {
    const getOne = factory.getOne({ findById: async () => null });
    await assert.rejects(invoke(getOne, { params: { id: '0' } }), { statusCode: 400 });
    await assert.rejects(invoke(getOne, { params: { id: '2' } }), { statusCode: 404 });
});

test('opt-in write handlers delegate to the supplied model', async () => {
    const Model = {
        create: async body => body,
        findByIdAndUpdate: async (id, body) => ({ id, ...body }),
        findByIdAndDelete: async id => ({ id }),
    };
    const req = { params: { id: '7' }, body: { name: 'Test' } };
    const created = await invoke(factory.createOne(Model), req);
    assert.equal(created.statusCode, 201);
    assert.deepEqual(created.body, req.body);
    assert.deepEqual((await invoke(factory.updateOne(Model), req)).body, { id: 7, name: 'Test' });
    assert.deepEqual((await invoke(factory.deleteOne(Model), req)).body, { id: 7 });
});
