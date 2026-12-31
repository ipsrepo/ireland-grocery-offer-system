import {END_DATE_UNAVAILABLE, formatDate} from '../../../utils/formatters.js';

export default function OfferTiming({unitPrice, expiry}) {
    return (
        <div
            className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-line pt-3 text-sm font-medium text-unit">
            {unitPrice && <span className="break-words">{unitPrice}</span>}
            {expiry ? (
                <time
                    dateTime={expiry.date}
                    title={formatDate(expiry.date)}
                    className={expiry.urgent ? 'font-bold text-urgent' : ''}
                >
                    {expiry.label}
                </time>
            ) : (
                <span className="ml-auto text-right text-xs text-muted">
                    {END_DATE_UNAVAILABLE}
                </span>
            )}
        </div>
    );
}
