# GoodBasket API

Run npm test for the Node test suite. Run npm start from backend with DATABASE_URL configured in .env. The default port is 8000.

## Adding a resource

1. Create models/productModel.js. Export resource = 'Product', findById(id) returning one row or undefined, and find(query) returning { rows, total }. Keep SQL here and use bound parameters for values.
2. Export features from the model when custom filtering or sorting is needed. See models/offerFilters.js. The factory supplies filters, order, page, limit and offset. Only interpolate trusted SQL fragments from the model.
3. Create controllers/productController.js.

```js
const Product = require('../models/productModel');
const factory = require('./handlerFactory');

exports.getAllProducts = factory.getAll(Product);
exports.getProduct = factory.getOne(Product);
```

4. Create routes/productRoutes.js.

```js
const express = require('express');
const productController = require('../controllers/productController');
const router = express.Router({ mergeParams: true });

router.route('/').get(productController.getAllProducts);
router.route('/:id').get(productController.getProduct);

module.exports = router;
```

5. Register app.use('/api/products', require('./routes/productRoutes')) in app.js above the 404 handler. Declare named routes before /:id. Add tests under tests/controllers and tests/routes.

## Conventions

Wrap custom handlers with catchAsync. Throw new AppError(message, statusCode) for expected failures. errorController returns { error } for the existing frontend. Lists return { data, pagination }, single resources return the record itself.

The factory also supports create(body), findByIdAndUpdate(id, body) and findByIdAndDelete(id) via createOne, updateOne and deleteOne. Implement validation, writable field allowlists and appropriate access controls before mounting write routes. Offers are read-only.

The research/experiment3 fixture preserves the pre-refactor controller for historical verification. Future snapshots fingerprint the recommendation controller and offer model.
