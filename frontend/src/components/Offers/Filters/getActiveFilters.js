import {offerTypes} from './offerTypes.js';

export function getActiveFilters(state) {
    const {query, retailer, categories, offerType, maxPrice, changeFilter} = state;
    const type = offerTypes.find((option) => option.value === offerType);
    const filters = [];

    function add(key, label, setter, resetValue = '') {
        filters.push({key, label, remove: () => changeFilter(setter, resetValue)});
    }

    if (query.trim()) add('search', 'Search: ' + query.trim(), state.setQuery);
    if (retailer) add('store', retailer, state.setRetailer);
    for (const category of categories) {
        add('category-' + category, category, state.setCategories, (current) =>
            current.filter((item) => item !== category),
        );
    }
    if (type?.value) add('type', type.label, state.setOfferType);
    if (maxPrice) add('price', 'Up to €' + maxPrice, state.setMaxPrice);

    return filters;
}
