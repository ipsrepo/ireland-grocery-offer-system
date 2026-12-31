const buttonClasses = (active) =>
    `whitespace-nowrap rounded-full border px-3 py-2 text-[11px] font-semibold transition ${
        active
            ? 'border-leaf-900 bg-leaf-900 text-surface shadow-sm'
            : 'border-line bg-filter text-filter-ink hover:border-leaf-500 hover:bg-leaf-50 hover:text-leaf-700'
    }`;

export default function FilterButton({
                                         selected,
                                         onClick,
                                         children,
                                         style,
                                         prefix = '',
                                         className = '',
                                     }) {
    const classes = [prefix, buttonClasses(selected), className].filter(Boolean).join(' ');
    return (
        <button
            type="button"
            style={style}
            className={classes}
            aria-pressed={selected}
            onClick={onClick}
        >
            {children}
        </button>
    );
}
