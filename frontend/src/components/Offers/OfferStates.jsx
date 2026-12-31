import Icon from '../UI/Icon.jsx';

export function OfferLoading() {
    return (
        <div
            className="grid grid-cols-2 gap-3 min-[700px]:grid-cols-3 min-[1000px]:grid-cols-4 min-[700px]:gap-[17px]"
            aria-label="Loading offers"
        >
            {Array.from({length: 8}, (_, index) => (
                <div
                    className="h-[270px] rounded-xl border border-line bg-surface p-3"
                    key={index}
                >
                    <div className="h-[145px] animate-shimmer rounded-lg bg-skeleton bg-[length:200%_100%]"/>
                    <div className="mt-3.5 h-2.5 w-[70%] rounded bg-skeleton-base"/>
                    <div className="mt-2.5 h-2.5 w-[43%] rounded bg-skeleton-base"/>
                </div>
            ))}
        </div>
    );
}

export function OfferMessage({error, onClear}) {
    return (
        <div className="rounded-xl border border-line bg-surface px-5 py-14 text-center">
            <h3
                className={`font-display text-lg font-bold ${error ? 'text-error' : 'text-message'}`}
            >
                {error ? 'Something’s not quite right.' : 'No offers in this basket yet.'}
            </h3>
            <p className="mt-2 text-xs text-muted">
                {error
                    ? `${error} Make sure the API and PostgreSQL are running.`
                    : 'Try another search or clear a filter to discover more.'}
            </p>
            {!error && (
                <button
                    className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-leaf-700"
                    onClick={onClear}
                >
                    Clear filters <Icon name="arrow" size={16}/>
                </button>
            )}
        </div>
    );
}
