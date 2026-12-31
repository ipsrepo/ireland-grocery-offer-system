import LoyaltyPrice, {loyaltyInfo} from '../Offers/LoyaltyPrice.jsx';
import {formatMoney} from '../../utils/formatters.js';

export default function OfferPrice({offer}) {
    if (loyaltyInfo(offer))
        return (
            <div className="mt-5">
                <LoyaltyPrice offer={offer}/>
            </div>
        );
    return (
        <div className="mt-5 flex items-baseline gap-3">
            <strong className="font-display text-3xl font-extrabold text-leaf-900">
                {formatMoney(offer.price) || 'See in store'}
            </strong>
            {formatMoney(offer.original_price) && (
                <del className="text-sm text-muted">{formatMoney(offer.original_price)}</del>
            )}
            {Number(offer.discount_percent) > 0 && (
                <span className="rounded-full bg-leaf-100 px-3 py-1 text-sm font-bold text-leaf-700">
          -{Math.round(offer.discount_percent)}%
        </span>
            )}
        </div>
    );
}
