const sortOptions = [
    ['', 'Balanced retailers'],
    ['discount', 'Biggest discount'],
    ['price_asc', 'Price low to high'],
    ['price_desc', 'Price high to low'],
    ['ending', 'Ending soon'],
    ['ending_desc', 'Latest end date first'],
    ['name', 'Product name'],
];

export default function ResultsToolbar({hot, sort, onSort}) {
    return (
        <div className="results-toolbar">
            <span>{hot ? 'Hot offers' : 'Shop across retailers'}</span>
            <label>
                Sort by{' '}
                <select value={sort} onChange={onSort}>
                    {sortOptions.map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    );
}
