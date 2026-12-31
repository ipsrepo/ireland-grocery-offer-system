const APIFeatures = require('../utils/apiFeatures');
const AppError = require('../utils/appError');
const catchAsync = require('../utils/catchAsync');
const {positiveId} = require('../utils/utils');

function byId(Model, operation) {
    return catchAsync(async (req, res) => {
        const resource = Model.resource || 'Record';
        const id = positiveId(req.params.id, resource);
        const record = await operation(id, req.body);
        if (!record) throw new AppError(`${resource} not found.`, 404);
        res.json(record);
    });
}

exports.getOne = (Model) => byId(Model, (id) => Model.findById(id));

exports.getAll = (Model) => catchAsync(async (req, res) => {
    const {query} = new APIFeatures(req.query, Model.features)
        .filter()
        .sort()
        .limit()
        .pagination();

    const {rows, total} = await Model.find(query);
    const {page, limit} = query;
    res.json({
        data: rows,
        pagination: {page, limit, total, pages: Math.ceil(total / limit)},
    });
});

exports.createOne = (Model) => catchAsync(async (req, res) => {
    const record = await Model.create(req.body);
    res.status(201).json(record);
});

exports.updateOne = (Model) =>
    byId(Model, (id, body) => Model.findByIdAndUpdate(id, body));

exports.deleteOne = (Model) =>
    byId(Model, (id) => Model.findByIdAndDelete(id));
