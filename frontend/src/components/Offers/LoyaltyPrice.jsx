import {formatMoney} from '../../utils/formatters.js';

export function loyaltyInfo(offer) {
    const retailer = (offer.retailer || '').toLowerCase();
    const label =
        retailer === 'tesco' ? 'Clubcard' : retailer === 'supervalu' ? 'Real Rewards' : null;
    if (
        !label ||
        !(
            /^(true|yes|1)$/i.test(String(offer.loyalty_required)) ||
            offer.promotion_group === 'LOYALTY_PRICE'
        )
    )
        return null;
    const description = offer.offer_description || '';
    const bundle =
        Number(offer.minimum_quantity) > 1 ||
        offer.promotion_group === 'MULTI_BUY' ||
        offer.promotion_group === 'BUNDLE_OFFER' ||
        /\b\d+\s+for\b/i.test(description);
    const valid = (v) =>
        v != null && v !== '' && Number.isFinite(Number(v)) && Number(v) > 0;
    let price = valid(offer.loyalty_price) ? Number(offer.loyalty_price) : null;
    if (!bundle && price === null && retailer === 'tesco') {
        const match = description.match(
            /^\s*(?:€\s*(\d+(?:\.\d{1,2})?)|(\d+)c)\s+Clubcard Price\b/i,
        );
        if (match) price = match[1] ? Number(match[1]) : Number(match[2]) / 100;
    }
    return {
        label,
        bundle,
        price,
        description,
        regular: valid(offer.original_price) ? offer.original_price : null,
    };
}

export default function LoyaltyPrice({offer}) {
    const info = loyaltyInfo(offer);
    if (!info) return <strong>{formatMoney(offer.price) || 'See in store'}</strong>;
    return (
        <div className="loyalty-pricing">
            {info.regular != null && (
                <small className="loyalty-regular">
                    Regular price {formatMoney(info.regular)}
                </small>
            )}
            <div
                className={`loyalty-banner ${info.label === 'Clubcard' ? 'clubcard' : 'real-rewards'}`}
            >
        <span>
          {info.label} {info.bundle ? 'Offer' : 'Price'}
        </span>
                <strong>
                    {info.bundle
                        ? info.description || 'Multi-buy conditions apply'
                        : info.price != null
                            ? formatMoney(info.price)
                            : 'See offer conditions'}
                </strong>
                <small>
                    {info.label} required{info.bundle ? ' · Quantity conditions apply' : ''}
                </small>
            </div>
        </div>
    );
}
