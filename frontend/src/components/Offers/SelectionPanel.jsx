import {Link} from 'react-router-dom';
import {offerPath} from '../../app/paths.js';
import {getCardDetails, getMemberPrice} from '../../utils/offerCard.js';
import {END_DATE_UNAVAILABLE, formatMoney} from '../../utils/formatters.js';
import RetailerBadge from './RetailerBadge.jsx';
import Icon from '../UI/Icon.jsx';

function ProductLink({offer, title}) {
    const pack = [offer.pack_size, offer.pack_unit].filter(Boolean).join(' ');
    return (
        <Link className="comparison-product" to={offerPath(offer.id)}>
      <span className="comparison-image">
        <Icon name="basket" size={24}/>
          {offer.image_url && (
              <img
                  src={offer.image_url}
                  alt=""
                  loading="lazy"
                  onError={(event) => {
                      event.currentTarget.hidden = true;
                  }}
              />
          )}
      </span>
            <span>
        {title}
                {pack && <small>{pack}</small>}
      </span>
        </Link>
    );
}

function ComparisonPrice({offer, program}) {
    if (!program) return <strong>{formatMoney(offer.price) || 'See in store'}</strong>;
    const {regular, deal} = getMemberPrice(offer);
    return (
        <>
            <strong
                className={
                    program === 'Clubcard'
                        ? 'bg-clubcard text-clubcard-ink'
                        : 'bg-rewards-panel text-surface'
                }
            >
                {program} {deal || 'offer'}
            </strong>
            {regular && <small>Regular {regular}</small>}
        </>
    );
}

function ComparisonRow({offer, onRemove}) {
    const {title, program, unitPrice, expiry} = getCardDetails(offer);
    return (
        <tr>
            <th scope="row">
                <ProductLink offer={offer} title={title}/>
            </th>
            <td data-label="Retailer">
                <RetailerBadge name={offer.retailer}/>
            </td>
            <td data-label="Price" className="comparison-price">
                <ComparisonPrice offer={offer} program={program}/>
            </td>
            <td data-label="Promotion">
                {offer.offer_description || offer.promotion_group || '—'}
            </td>
            <td data-label="Unit price">{unitPrice || '—'}</td>
            <td data-label="Ends" className={expiry?.urgent ? 'font-bold text-urgent' : ''}>
                {expiry?.label || END_DATE_UNAVAILABLE}
            </td>
            <td>
                <button
                    className="shortlist-action"
                    aria-label={'Remove ' + title}
                    onClick={() => onRemove(offer)}
                >
                    Remove
                </button>
            </td>
        </tr>
    );
}

export function SelectionPanel({selection}) {
    return (
        <table className="comparison-table" aria-label="Compare saved offers">
            <thead>
            <tr>
                {['Product', 'Retailer', 'Price', 'Promotion', 'Unit price', 'Ends'].map(
                    (label) => (
                        <th key={label} scope="col">
                            {label}
                        </th>
                    ),
                )}
                <th scope="col">
                    <span className="sr-only">Actions</span>
                </th>
            </tr>
            </thead>
            <tbody>
            {selection.items.map((offer) => (
                <ComparisonRow key={offer.id} offer={offer} onRemove={selection.toggle}/>
            ))}
            </tbody>
        </table>
    );
}
