const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const AppError = require('./utils/appError');
const globalErrorHandler = require('./controllers/errorController');
const healthRouter = require('./routes/healthRoutes');
const offerRouter = require('./routes/offerRoutes');

const app = express();
const origins = (process.env.FRONTEND_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

app.use(helmet());
app.use(cors({ origin: origins }));
app.use(morgan('dev'));
app.use(express.json({ limit: '10kb' }));

app.use('/api/health', healthRouter);
app.use('/api/offers', offerRouter);

app.use((req, res, next) => {
    next(new AppError(`Route not found: ${req.originalUrl}`, 404));
});
app.use(globalErrorHandler);

module.exports = app;
