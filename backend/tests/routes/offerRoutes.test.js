const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const app = require('../../app');
const pool = require('../../config/database');

test('public endpoints retain their paths, JSON shapes and read-only access', async t => {
    t.mock.method(pool, 'query', async sql => {
        if (sql.includes('AS total_offers')) return { rows: [{ total_offers: 1 }] };
        if (sql.includes('AS total')) return { rows: [{ total: 1 }] };
        if (sql.includes('DISTINCT')) return { rows: [{ value: 'sample' }] };
        return { rows: [{ id: 1 }] };
    });
    const server = app.listen(0, '127.0.0.1');
    t.after(() => server.close());
    await once(server, 'listening');

    async function request(path, status = 200, method = 'GET') {
        const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/' + path, { method });
        assert.equal(response.status, status);
        return response.json();
    }

    assert.equal((await request('health')).database, 'connected');
    assert.equal((await request('offers')).pagination.total, 1);
    assert.equal((await request('offers/summary')).total_offers, 1);
    assert.deepEqual((await request('offers/filters')).categories, ['sample']);
    assert.deepEqual((await request('offers/recommendations')).data, [{ id: 1 }]);
    assert.deepEqual(await request('offers/1'), { id: 1 });
    assert.ok((await request('offers/abc', 400)).error);
    assert.ok((await request('offers?max_price=-1', 400)).error);
    assert.ok((await request('offers/recommendations?max_price=0', 400)).error);
    assert.ok((await request('offers', 404, 'POST')).error);
    assert.ok((await request('offers/1', 404, 'DELETE')).error);
});
