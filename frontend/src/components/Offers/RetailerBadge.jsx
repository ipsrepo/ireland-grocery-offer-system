const retailers = ['tesco', 'supervalu', 'aldi', 'dunnes', 'lidl'];

export function retailerProps(name) {
    const key = (name || '').toLowerCase().replace(/\s/g, '');
    const retailer = retailers.find((prefix) => key.startsWith(prefix));
    if (retailer) return {className: 'store-' + retailer};
    const index = Array.from(key).reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 360, 0);
    return {className: 'store-other', style: {'--store-index': index}};
}

export default function RetailerBadge({name}) {
    const {className, style} = retailerProps(name);
    return (
        <b className={'retailer-badge ' + className} style={style}>
            {name || 'Local retailer'}
        </b>
    );
}
