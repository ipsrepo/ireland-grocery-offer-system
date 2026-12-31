import OfferBrowser from '../components/Offers/OfferBrowser.jsx';
import useOffers from '../hooks/useOffers.js';

export default function OffersPage({selection}) {
    const state = useOffers();
    return (
        <section className="shop-page">
            <OfferBrowser state={state} selection={selection}/>
        </section>
    );
}
