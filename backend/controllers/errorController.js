const AppError = require('../utils/appError');

function normaliseError(error) {
    if (error instanceof AppError) return error;
    if (error.type === 'entity.too.large') return new AppError('Request body too large.', 413);
    if (error.status === 400) return new AppError('Invalid request.', 400);
    if (error.code === '23505') return new AppError('Record already exists.', 409);
    if (['23502', '23503', '23514', '22P02'].includes(error.code)) {
        return new AppError('Invalid record data.', 400);
    }

    console.error(error);
    return new AppError('The request could not be completed.', 500);
}

module.exports = (error, req, res, next) => {
    if (res.headersSent) return next(error);
    const {statusCode, message} = normaliseError(error);
    return res.status(statusCode).json({error: message});
};
