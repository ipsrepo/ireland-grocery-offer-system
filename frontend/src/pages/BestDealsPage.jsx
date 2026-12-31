import BestDeals from '../components/Offers/BestDeals.jsx';
import useOffers from '../hooks/useOffers.js';

export default function BestDealsPage({selection}) {
    const {filters} = useOffers({enabled: false});
    return (
        <section className="shop-page">
            <BestDeals filters={filters} selection={selection}/>
        </section>
    );
}
