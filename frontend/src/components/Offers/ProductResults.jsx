import OfferCard from './OfferCard.jsx';
import ShortlistButton from './ShortlistButton.jsx';

export default function ProductResults({offers, selection, view = 'grid', renderHeader}) {
    const grid = view === 'grid';

    return (
        <div className={grid ? 'product-grid' : 'product-list'}>
            {offers.map((offer, index) => (
                <article key={offer.id} className="product-tile">
                    {renderHeader?.(offer)}
                    <OfferCard offer={offer} index={index}/>
                    <ShortlistButton
                        className="select-product"
                        offer={offer}
                        selection={selection}
                        showIcon
                    />
                </article>
            ))}
        </div>
    );
}
