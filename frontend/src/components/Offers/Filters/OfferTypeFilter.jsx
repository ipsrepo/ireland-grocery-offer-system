import FilterGroup from './FilterGroup.jsx';
import FilterButton from './FilterButton.jsx';

import {offerTypes} from './offerTypes.js';

export default function OfferTypeFilter({offerType, onChange}) {
    return (
        <FilterGroup label="Offer type">
            {offerTypes.map(({value, label, tone}) => (
                <FilterButton
                    key={value}
                    className={tone ? 'store-filter ' + tone : ''}
                    selected={offerType === value}
                    onClick={() => onChange(value)}
                >
                    {label}
                </FilterButton>
            ))}
        </FilterGroup>
    );
}
