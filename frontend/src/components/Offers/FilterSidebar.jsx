import Icon from '../UI/Icon.jsx';
import OfferFilters from './OfferFilters.jsx';

function PriceFilter({value, onChange}) {
    return (
        <label className="field-label">
            Maximum listed price
            <select value={value} onChange={onChange}>
                {['', '2', '5', '10', '20', '50'].map((amount) => (
                    <option key={amount} value={amount}>
                        {amount ? `€${amount}` : 'Any price'}
                    </option>
                ))}
            </select>
        </label>
    );
}

export default function FilterSidebar({state}) {
    return (
        <aside className="filter-sidebar">
            <h3>
                <Icon name="filter" size={20}/> Refine results
            </h3>
            <OfferFilters
                query={state.query}
                retailer={state.retailer}
                categories={state.categories}
                offerType={state.offerType}
                filters={state.filters}
                onQueryChange={state.updateFilter(state.setQuery)}
                onRetailerChange={(v) => state.changeFilter(state.setRetailer, v)}
                onCategoryChange={(values) => state.changeFilter(state.setCategories, values)}
                onOfferTypeChange={(v) => state.changeFilter(state.setOfferType, v)}
            />
            <PriceFilter
                value={state.maxPrice}
                onChange={state.updateFilter(state.setMaxPrice)}
            />
            <button className="reset-button" onClick={state.clearFilters}>
                Reset all filters
            </button>
        </aside>
    );
}
