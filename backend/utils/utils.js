const AppError = require('./appError');

exports.positiveId = (value, resource) => {
    const id = Number(value);
    if (!/^\d+$/.test(value) || !Number.isSafeInteger(id) || id < 1) {
        throw new AppError(`${resource} ID must be a positive integer.`, 400);
    }
    return id;
};
