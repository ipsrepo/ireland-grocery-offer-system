import {getMemberPrice} from '../../../utils/offerCard.js';

export default function MemberPrice({offer, program}) {
    const {deal, regular} = getMemberPrice(offer);
    return (
        <>
            {regular && (
                <p className="mb-2 text-base font-semibold text-price">Regular price {regular}</p>
            )}
            <div
                className={'member-price ' + (program === 'Clubcard' ? 'clubcard' : 'rewards')}
            >
                <b>{program} Offer</b>
                {deal && <strong>{deal}</strong>}
            </div>
        </>
    );
}
