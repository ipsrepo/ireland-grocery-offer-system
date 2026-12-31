const pool = require('../config/database');
const catchAsync = require('../utils/catchAsync');

exports.getHealth = catchAsync(async (req, res) => {
    await pool.query('SELECT 1');
    res.json({status: 'ok', database: 'connected'});
});
