import Shortlist from '../components/Offers/Shortlist.jsx';

export default function ShortlistPage({selection}) {
    return (
        <section className="shop-page">
            <Shortlist selection={selection}/>
        </section>
    );
}
