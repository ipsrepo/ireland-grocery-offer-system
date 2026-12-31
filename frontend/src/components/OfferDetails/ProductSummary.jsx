import displayText from '../../utils/displayText.js';
import OfferPrice from './OfferPrice.jsx';

export default function ProductSummary({offer}) {
    return (
        <>
            <div className="section-eyebrow">
                {displayText(offer.retailer) || 'Grocery offer'}
            </div>
            <h1 className="mb-2 mt-2 font-display text-3xl font-extrabold tracking-tight">
                {displayText(offer.product_name) || 'Product details'}
            </h1>
            <p className="text-sm text-muted">{displayText(offer.category)}</p>
            <OfferPrice offer={offer}/>
            {offer.product_url && (
                <a
                    className="mt-6 inline-flex rounded-lg bg-leaf-900 px-5 py-3 text-sm font-bold text-surface no-underline hover:bg-leaf-900"
                    href={offer.product_url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View product at {displayText(offer.retailer) || 'retailer'} ↗
                </a>
            )}
        </>
    );
}
