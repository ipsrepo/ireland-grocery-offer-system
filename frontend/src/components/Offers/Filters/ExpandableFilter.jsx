import {useId, useState} from 'react';

function Chevron({expanded}) {
    return (
        <svg
            aria-hidden="true"
            className={expanded ? 'rotate-180' : ''}
            width="16"
            height="16"
            viewBox="0 0 16 16"
        >
            <path
                d="M3 6l5 5 5-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    );
}

export default function ExpandableFilter({title, summary, children}) {
    const [expanded, setExpanded] = useState(false);
    const categoryId = useId();
    return (
        <section className="overflow-hidden rounded-xl border border-line">
            <button
                type="button"
                className="flex w-full items-center justify-between gap-2 bg-filter-heading p-3 text-left text-sm font-bold"
                aria-expanded={expanded}
                aria-controls={categoryId}
                onClick={() => setExpanded((open) => !open)}
            >
        <span>
          {title}
            <span className="block text-xs font-medium text-filter-summary">{summary}</span>
        </span>
                <Chevron expanded={expanded}/>
            </button>
            <div
                id={categoryId}
                hidden={!expanded}
                className="max-h-64 overflow-y-auto border-t border-line p-2"
            >
                {children}
            </div>
        </section>
    );
}
