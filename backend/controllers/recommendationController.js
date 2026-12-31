const Offer = require('../models/offerModel');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');

exports.getRecommendations = catchAsync(async (req, res) => {
    const {category = '', retailer = '', max_price = '20'} = req.query;
    const budget = Number(max_price);

    if (!Number.isFinite(budget) || budget <= 0) {
        throw new AppError('Budget must be positive.', 400);
    }

    const data = await Offer.getRecommendations({category, retailer, budget});
    res.json({data});
});
