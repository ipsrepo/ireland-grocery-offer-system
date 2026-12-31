const euro = new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
});

const shortDate = new Intl.DateTimeFormat('en-IE', {
    day: 'numeric',
    month: 'short',
});

export function formatMoney(value) {
    if (value === null || value === undefined || value === '') return null;
    return euro.format(Number(value));
}

export function formatDate(value) {
    if (!value) return null;
    const date = new Date(String(value).slice(0, 10) + 'T00:00:00');
    return Number.isNaN(date.getTime()) ? null : shortDate.format(date);
}

export function formatToday() {
    return new Intl.DateTimeFormat('en-IE', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    }).format(new Date());
}

const irelandDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Dublin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
});

export const END_DATE_UNAVAILABLE = 'End date unavailable';

export function offerExpiry(value, now = new Date()) {
    if (!value) return null;
    const date = String(value).slice(0, 10);
    const days = (Date.parse(date) - Date.parse(irelandDate.format(now))) / 86400000;
    if (!Number.isInteger(days)) return null;
    const label =
        days < 0
            ? 'Ended ' + formatDate(date)
            : days === 0
                ? 'Ends today'
                : days === 1
                    ? 'Ends tomorrow'
                    : days <= 7
                        ? 'Ends in ' + days + ' days'
                        : 'Ends ' + formatDate(date);
    return {date, label, urgent: days >= 0 && days <= 2};
}
