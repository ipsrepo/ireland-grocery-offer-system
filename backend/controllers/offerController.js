const factory = require('./handlerFactory');
const Offer = require('../models/offerModel');
const catchAsync = require('../utils/catchAsync');

exports.getAllOffers = factory.getAll(Offer);
exports.getOffer = factory.getOne(Offer);

exports.getFilters = catchAsync(async (req, res) => {
    res.json(await Offer.getFilters());
});

exports.getSummary = catchAsync(async (req, res) => {
    res.json(await Offer.getSummary());
});
