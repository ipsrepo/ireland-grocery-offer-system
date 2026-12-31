import Detail from './Detail.jsx';
import {END_DATE_UNAVAILABLE, formatDate, formatMoney} from '../../utils/formatters.js';

export default function ProductFacts({offer}) {
    return (
        <section className="mt-8 rounded-xl border border-line bg-surface px-5">
            <h2 className="mb-1 mt-4 font-display text-lg font-bold">
                Product and offer details
            </h2>
            <dl>
                <Detail label="Brand" value={offer.brand}/>
                <Detail label="Description" value={offer.product_description}/>
                <Detail
                    label="Pack size"
                    value={[offer.pack_size, offer.pack_unit].filter(Boolean).join(' ')}
                />
                <Detail label="Barcode" value={offer.barcode}/>
                <Detail label="Promotion" value={offer.offer_description}/>
                <Detail label="Promotion type" value={offer.promotion_type}/>
                <Detail label="Offer mechanic" value={offer.offer_mechanic}/>
                <Detail label="Offer category" value={offer.offer_category}/>
                <Detail label="Minimum quantity" value={offer.minimum_quantity}/>
                <Detail label="Bundle price" value={formatMoney(offer.bundle_price)}/>
                <Detail label="Loyalty required" value={offer.loyalty_required}/>
                <Detail label="Loyalty program" value={offer.loyalty_program}/>
                <Detail label="Offer conditions" value={offer.offer_conditions}/>
                <Detail label="Offer starts" value={formatDate(offer.start_date)}/>
                <Detail
                    label="Offer ends"
                    value={formatDate(offer.end_date) || END_DATE_UNAVAILABLE}
                />
                <Detail label="Offer status" value={offer.offer_status}/>
                <Detail label="Data quality" value={offer.data_quality_status}/>
            </dl>
        </section>
    );
}
