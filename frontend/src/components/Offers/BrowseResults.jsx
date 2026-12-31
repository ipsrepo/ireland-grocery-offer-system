import OfferPagination from './OfferPagination.jsx';
import {OfferLoading, OfferMessage} from './OfferStates.jsx';
import ProductResults from './ProductResults.jsx';

export default function BrowseResults({state, selection, view}) {
    function changePage(next) {
        state.setPage(next);
        document.getElementById('results-heading')?.scrollIntoView({block: 'start'});
    }

    if (state.error) return <OfferMessage error={state.error}/>;
    if (state.loading) return <OfferLoading/>;
    if (!state.offers.length) return <OfferMessage onClear={state.clearFilters}/>;
    return (
        <>
            <ProductResults offers={state.offers} selection={selection} view={view}/>
            <OfferPagination
                page={state.page}
                pages={state.pagination.pages}
                onPageChange={changePage}
            />
        </>
    );
}
