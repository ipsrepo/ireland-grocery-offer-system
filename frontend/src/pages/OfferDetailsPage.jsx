import {Link} from 'react-router-dom';
import {paths} from '../app/paths.js';
import useOfferDetails from '../hooks/useOfferDetails.js';
import ProductImage from '../components/OfferDetails/ProductImage.jsx';
import ProductSummary from '../components/OfferDetails/ProductSummary.jsx';
import ProductFacts from '../components/OfferDetails/ProductFacts.jsx';
import SourceDetails from '../components/OfferDetails/SourceDetails.jsx';

function OfferError({error}) {
    return (
        <section className="py-16 text-center">
            <h1 className="font-display text-2xl font-bold">Could not load this offer</h1>
            <p className="mt-2 text-muted">{error}</p>
            <Link className="mt-5 inline-block text-leaf-700 underline" to={paths.current}>
                Back to offers
            </Link>
        </section>
    );
}

export default function OfferDetailsPage({offerId}) {
    const {offer, error, loading} = useOfferDetails(offerId);
    if (loading)
        return <p className="py-16 text-center text-muted">Loading product details…</p>;
    if (error) return <OfferError error={error}/>;
    if (!offer) return null;

    return (
        <div className="py-8 sm:py-12">
            <Link
                className="text-sm text-leaf-700 no-underline hover:underline"
                to={paths.current}
            >
                ← Back to offers
            </Link>
            <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
                <ProductImage offer={offer}/>
                <section className="min-w-0 [overflow-wrap:anywhere]">
                    <ProductSummary offer={offer}/>
                    <ProductFacts offer={offer}/>
                </section>
            </div>
            <SourceDetails offer={offer}/>
        </div>
    );
}
