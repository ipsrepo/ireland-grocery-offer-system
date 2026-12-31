import FilterButton from './FilterButton.jsx';
import ExpandableFilter from './ExpandableFilter.jsx';
import {toggleCategory} from '../../../utils/categorySelection.js';

export default function CategoryFilter({options, categories, onChange}) {
    return (
        <ExpandableFilter
            title="Category"
            summary={categories.join(', ') || 'Every category'}
        >
            <div role="group" aria-label="Categories" className="flex flex-wrap gap-2">
                <FilterButton selected={!categories.length} onClick={() => onChange([])}>
                    All categories
                </FilterButton>
                {options.map((item) => {
                    const selected = categories.includes(item);
                    return (
                        <FilterButton
                            key={item}
                            selected={selected}
                            className="max-w-full !whitespace-normal"
                            onClick={() => onChange(toggleCategory(categories, item))}
                        >
                            {selected && <span aria-hidden="true">✓ </span>}
                            {item}
                        </FilterButton>
                    );
                })}
            </div>
        </ExpandableFilter>
    );
}
