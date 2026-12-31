import ActiveFilters from './Filters/ActiveFilters.jsx';
import {useState} from 'react';
import {MarketSummary} from './MarketSummary.jsx';
import SectionBanner from './SectionBanner.jsx';
import BrowseHeading from './BrowseHeading.jsx';
import FilterSidebar from './FilterSidebar.jsx';
import ResultsToolbar from './ResultsToolbar.jsx';
import BrowseResults from './BrowseResults.jsx';

export default function OfferBrowser({hot, state, selection}) {
    const [view, setView] = useState('grid');
    return (
        <>
            {hot ? (
                <SectionBanner eyebrow="BIG SAVINGS" title="Hot offers.">
                    Active offers ranked by reported discount. Check loyalty and multi-buy
                    conditions before shopping.
                </SectionBanner>
            ) : (
                <MarketSummary/>
            )}
            <BrowseHeading state={state} hot={hot} view={view} setView={setView}/>
            <div className="browse-layout">
                <FilterSidebar state={state}/>
                <div className="results-column">
                    <ActiveFilters state={state}/>
                    <ResultsToolbar
                        hot={hot}
                        sort={state.sort}
                        onSort={state.updateFilter(state.setSort)}
                    />
                    <BrowseResults state={state} selection={selection} view={view}/>
                </div>
            </div>
        </>
    );
}
