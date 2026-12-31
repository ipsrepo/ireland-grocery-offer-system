import {formatMoney} from '../../../utils/formatters.js';

export default function StandardPrice({offer, saving}) {
    return (
        <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="flex items-baseline gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">
          Only
        </span>
                <strong className="font-display text-2xl font-extrabold tracking-tight text-emerald">
                    {formatMoney(offer.price) || 'See in store'}
                </strong>
                {saving > 0 && (
                    <del className="text-xs text-previous-price">
                        {formatMoney(offer.original_price)}
                    </del>
                )}
            </div>
            {saving > 0 && (
                <span className="rounded-full bg-savings px-2.5 py-1 text-xs font-bold text-savings-ink">
          Save {formatMoney(saving)}
        </span>
            )}
        </div>
    );
}
