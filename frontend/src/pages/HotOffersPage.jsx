import OfferBrowser from '../components/Offers/OfferBrowser.jsx';
import useOffers from '../hooks/useOffers.js';

export default function HotOffersPage({selection}) {
    const state = useOffers({defaultSort: 'discount'});
    return (
        <section className="shop-page">
            <OfferBrowser hot state={state} selection={selection}/>
        </section>
    );
}
