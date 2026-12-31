import Icon from '../UI/Icon.jsx';

export default function ShortlistButton({
                                            offer,
                                            selection,
                                            showIcon = false,
                                            className,
                                        }) {
    const selected = selection.items.some((item) => String(item.id) === String(offer.id));

    return (
        <button
            className={className}
            aria-pressed={selected}
            onClick={() => selection.toggle(offer)}
        >
            {showIcon && <Icon name="heart" size={17}/>}
            {selected ? 'Saved · Remove' : 'Save to shortlist'}
        </button>
    );
}
