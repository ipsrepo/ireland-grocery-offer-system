import {Link} from 'react-router-dom';
import {offerPath} from '../../app/paths.js';
import Icon from '../UI/Icon.jsx';
import {getCardDetails} from '../../utils/offerCard.js';
import OfferImage from './Card/OfferImage.jsx';
import OfferSummary from './Card/OfferSummary.jsx';
import MemberPrice from './Card/MemberPrice.jsx';
import StandardPrice from './Card/StandardPrice.jsx';
import OfferTiming from './Card/OfferTiming.jsx';

export {default as OfferBadge} from './Card/OfferBadge.jsx';
export {MemberPrice as LoyaltyPrice};

export default function OfferCard({offer, index = 0}) {
    const {program, title, description, discount, saving, unitPrice, expiry} =
        getCardDetails(offer);
    return (
        <Link
            to={offerPath(offer.id)}
            className="offer-card group flex h-full flex-col overflow-hidden rounded-2xl border border-card bg-surface text-inherit no-underline shadow-sm transition duration-200 hover:-translate-y-1 hover:border-card-hover hover:shadow-card-hover"
        >
            <OfferImage offer={offer} title={title} discount={discount} index={index}/>
            <div className="offer-content flex flex-1 flex-col p-3.5 sm:p-4">
                <div className="offer-copy min-w-0">
                    <OfferSummary
                        offer={offer}
                        title={title}
                        program={program}
                        description={description}
                    />
                </div>
                <div className="offer-pricing mt-auto">
                    {program ? (
                        <MemberPrice offer={offer} program={program}/>
                    ) : (
                        <StandardPrice offer={offer} saving={saving}/>
                    )}
                    <OfferTiming unitPrice={unitPrice} expiry={expiry}/>
                </div>
            </div>
            <span className="select-product view-deal">
        View deal <Icon name="arrow" size={17}/>
      </span>
        </Link>
    );
}
