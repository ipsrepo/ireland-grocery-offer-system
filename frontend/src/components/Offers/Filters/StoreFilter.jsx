import FilterGroup from './FilterGroup.jsx';
import FilterButton from './FilterButton.jsx';
import {retailerProps} from '../RetailerBadge.jsx';

export default function StoreFilter({retailers, retailer, onChange}) {
    return (
        <FilterGroup label="Stores">
            <FilterButton selected={!retailer} onClick={() => onChange('')}>
                All stores
            </FilterButton>
            {retailers.map((item) => {
                const {className, style} = retailerProps(item);
                return (
                    <FilterButton
                        key={item}
                        prefix={className + ' store-filter'}
                        style={style}
                        selected={retailer === item}
                        onClick={() => onChange(item)}
                    >
                        {item}
                    </FilterButton>
                );
            })}
        </FilterGroup>
    );
}
