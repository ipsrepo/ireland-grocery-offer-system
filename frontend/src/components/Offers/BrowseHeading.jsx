import Icon from '../UI/Icon.jsx';

function ViewToggle({view, setView}) {
    return (
        <div className="view-toggle" role="group" aria-label="Product layout">
            {['grid', 'list'].map((layout) => (
                <button
                    key={layout}
                    aria-pressed={view === layout}
                    onClick={() => setView(layout)}
                    aria-label={`${layout} view`}
                >
                    <Icon name={layout} size={19}/>
                    <span>{layout === 'grid' ? 'Grid' : 'List'}</span>
                </button>
            ))}
        </div>
    );
}

export default function BrowseHeading({state, hot, view, setView}) {
    const count = state.pagination.total.toLocaleString('en-IE');
    return (
        <div className="browse-heading" id="results-heading">
            <div>
                <span className="eyebrow">EXPLORE THE AISLES</span>
                <h2>
                    {hot
                        ? 'Biggest discounts'
                        : state.retailer
                            ? `${state.retailer} offers`
                            : 'Current offers'}
                </h2>
                <p aria-live="polite">
                    {state.loading ? 'Loading offers…' : `${count} offers matching your filters`}
                </p>
            </div>
            <ViewToggle view={view} setView={setView}/>
        </div>
    );
}
