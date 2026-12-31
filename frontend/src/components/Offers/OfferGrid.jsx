import OfferCard from './OfferCard.jsx';

export default function OfferGrid({offers}) {
    return (
        <div
            className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 min-[800px]:grid-cols-3 min-[1250px]:grid-cols-4 min-[700px]:gap-[17px]">
            {offers.map((offer, index) => (
                <OfferCard key={offer.id} offer={offer} index={index}/>
            ))}
        </div>
    );
}
