import Icon from '../UI/Icon.jsx';

export default function OfferPagination({page, pages, onPageChange}) {
    if (pages <= 1) return null;

    return (
        <nav
            className="mt-7 flex items-center justify-center gap-5 text-[11px] text-muted"
            aria-label="Offer pages"
        >
            <button
                className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-pagination disabled:cursor-not-allowed disabled:opacity-45"
                disabled={page <= 1}
                onClick={() => onPageChange((current) => current - 1)}
            >
                ← Previous
            </button>
            <span>
        Page <strong className="text-ink">{page}</strong> of {pages}
      </span>
            <button
                className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-pagination disabled:cursor-not-allowed disabled:opacity-45"
                disabled={page >= pages}
                onClick={() => onPageChange((current) => current + 1)}
            >
                Next <Icon name="arrow" size={15}/>
            </button>
        </nav>
    );
}
