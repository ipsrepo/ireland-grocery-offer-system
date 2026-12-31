const assert = require('node:assert/strict');

exports.invoke = async (handler, req = {}) => {
    const response = {
        statusCode: 200,
        status(code) {
            this.statusCode = code;
            return this;
        },
        json(data) {
            this.body = data;
        },
    };
    await handler(req, response, (error) => { throw error; });
    assert.ok(Object.hasOwn(response, 'body'));
    return response;
};
