import {getBadge} from '../../../utils/offerCard.js';

const badgeStyles = {
    Clubcard: 'bg-clubcard text-clubcard-ink',
    'Real Rewards': 'bg-rewards text-surface',
};

export default function OfferBadge({offer}) {
    const {program, label} = getBadge(offer);
    if (!label) return null;
    const colors = badgeStyles[program] || 'bg-leaf-900 text-surface';
    return <b className={'offer-badge ' + colors}>{label}</b>;
}
