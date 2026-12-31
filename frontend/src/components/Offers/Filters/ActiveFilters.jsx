import {getActiveFilters} from './getActiveFilters.js';

export default function ActiveFilters({state}) {
    const filters = getActiveFilters(state);
    if (!filters.length) return null;

    return (
        <div
            role="group"
            aria-label="Active filters"
            className="mb-4 flex flex-wrap items-center gap-2"
        >
            {filters.map(({key, label, remove}) => (
                <button
                    key={key}
                    type="button"
                    onClick={remove}
                    aria-label={'Remove filter: ' + label}
                    className="inline-flex max-w-full items-center gap-2 rounded-full border border-filter-chip-border bg-filter-chip py-1.5 pl-3 pr-2 text-sm font-semibold text-forest transition hover:bg-filter-chip-hover"
                >
                    <span className="truncate">{label}</span>
                    <span
                        aria-hidden="true"
                        className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface text-lg leading-none"
                    >
            ×
          </span>
                </button>
            ))}
        </div>
    );
}
