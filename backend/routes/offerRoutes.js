const express = require('express');
const offerController = require('../controllers/offerController');
const recommendationController = require('../controllers/recommendationController');

const router = express.Router({ mergeParams: true });

router.route('/').get(offerController.getAllOffers);
router.route('/summary').get(offerController.getSummary);
router.route('/filters').get(offerController.getFilters);
router.route('/recommendations').get(recommendationController.getRecommendations);
router.route('/:id').get(offerController.getOffer);

module.exports = router;
