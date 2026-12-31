class APIFeatures {
    constructor(queryString, options = {}) {
        this.queryString = queryString;
        this.options = options;
        this.query = {};
    }

    filter() {
        this.query.filters = this.options.filters?.(this.queryString) ?? {};
        return this;
    }

    sort() {
        const { sorts = {}, defaultSort } = this.options;
        const { sort } = this.queryString;
        this.query.order = Object.hasOwn(sorts, sort) ? sorts[sort] : defaultSort;
        return this;
    }

    limit() {
        const { defaultLimit = 24, maxLimit = 60 } = this.options;
        const size = Number.parseInt(this.queryString.limit, 10) || defaultLimit;
        this.query.limit = Math.min(maxLimit, Math.max(1, size));
        return this;
    }

    pagination() {
        const page = Number.parseInt(this.queryString.page, 10) || 1;
        this.query.page = Math.min(100000, Math.max(1, page));
        this.query.offset = (this.query.page - 1) * this.query.limit;
        return this;
    }
}

module.exports = APIFeatures;
