import OfferSearch from './Filters/OfferSearch.jsx';
import StoreFilter from './Filters/StoreFilter.jsx';
import CategoryFilter from './Filters/CategoryFilter.jsx';
import OfferTypeFilter from './Filters/OfferTypeFilter.jsx';

export default function OfferFilters({
                                         query,
                                         retailer,
                                         categories,
                                         offerType,
                                         filters,
                                         onQueryChange,
                                         onRetailerChange,
                                         onCategoryChange,
                                         onOfferTypeChange,
                                     }) {
    return (
        <div className="mb-5 space-y-3 rounded-2xl border border-card bg-surface p-3 shadow-sm sm:p-4">
            <OfferSearch query={query} onQueryChange={onQueryChange}/>
            <StoreFilter
                retailers={filters.retailers}
                retailer={retailer}
                onChange={onRetailerChange}
            />
            <CategoryFilter
                options={filters.categories}
                categories={categories}
                onChange={onCategoryChange}
            />
            <OfferTypeFilter offerType={offerType} onChange={onOfferTypeChange}/>
        </div>
    );
}
