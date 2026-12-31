import RetailerBadge from '../RetailerBadge.jsx';

export default function OfferSummary({offer, title, description, program}) {
    return (
        <>
            <div className="flex items-center gap-1.5 overflow-hidden text-xs text-metadata">
                <RetailerBadge name={offer.retailer}/>
                <span className="text-divider">·</span>
                <span className="truncate text-category">{offer.category || 'Grocery'}</span>
            </div>
            <h3
                className="mb-1 mt-3 min-h-[40px] line-clamp-2 font-display text-sm font-bold leading-5 tracking-tight text-title group-hover:text-leaf-700"
                title={title}
            >
                {title}
            </h3>
            {!program && (
                <p className="mb-4 line-clamp-2 min-h-[15px] text-xs leading-[15px] text-muted">
                    {description}
                </p>
            )}
        </>
    );
}
