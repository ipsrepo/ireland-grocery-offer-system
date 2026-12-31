import SectionBanner from './SectionBanner.jsx';
import {Recommendations} from './Recommendations.jsx';

export default function BestDeals({filters, selection}) {
    return (
        <>
            <SectionBanner eyebrow="TAILORED TO YOU" title="Find your best deals.">
                Choose your preferences and discover offers that fit your budget.
            </SectionBanner>
            <Recommendations filters={filters} selection={selection}/>
        </>
    );
}
