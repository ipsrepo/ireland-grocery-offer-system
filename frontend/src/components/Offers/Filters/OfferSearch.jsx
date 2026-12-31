import Icon from '../../UI/Icon.jsx';

export default function OfferSearch({query, onQueryChange}) {
    return (
        <label
            className="flex h-[43px] min-w-0 flex-[1_1_100%] items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-search sm:max-w-[440px] sm:flex-1">
            <Icon name="search" size={19}/>
            <input
                className="min-w-0 flex-1 border-0 bg-transparent text-xs text-ink outline-none placeholder:text-placeholder"
                value={query}
                onChange={onQueryChange}
                placeholder="Find your favourites..."
                aria-label="Search offers"
            />
        </label>
    );
}
