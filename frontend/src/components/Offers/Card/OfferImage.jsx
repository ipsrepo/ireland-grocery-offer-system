import OfferBadge from './OfferBadge.jsx';

const artwork = [
    ['bg-olive', 'text-olive-ink'],
    ['bg-peach', 'text-peach-ink'],
    ['bg-rose', 'text-rose-ink'],
    ['bg-sage', 'text-sage-ink'],
    ['bg-honey', 'text-honey-ink'],
    ['bg-mint', 'text-mint-ink'],
];
const symbols = ['✳', '◉', '✿', '✦', '◌', '✳'];

function ImageBadges({offer, discount}) {
    return (
        <div className="offer-badges">
            <OfferBadge offer={offer}/>
            {discount > 0 && (
                <span
                    className="ml-auto rounded-md bg-discount px-2.5 py-1.5 text-[11px] font-extrabold text-surface shadow-sm">
          −{discount}%
        </span>
            )}
        </div>
    );
}

export default function OfferImage({offer, title, discount, index}) {
    const [background, foreground] = artwork[index % artwork.length];
    return (
        <div
            className={`offer-image relative grid h-[160px] place-items-center overflow-hidden sm:h-[180px] ${background}`}
        >
            <span className="absolute h-[117px] w-[117px] rounded-full border border-artwork-ring"/>
            <span className="absolute h-[155px] w-[155px] rounded-full border border-artwork-ring"/>
            <span className={`z-[1] text-[58px] leading-none drop-shadow-sm ${foreground}`}>
        {symbols[index % symbols.length]}
      </span>
            <span
                className="absolute bottom-[15px] left-[17px] font-display text-[8px] font-bold uppercase tracking-[1.5px] text-artwork-label">
        {String(title).split(' ')[0]}
      </span>
            <ImageBadges offer={offer} discount={discount}/>
            {offer.image_url && (
                <img
                    className="absolute inset-0 z-[1] h-full w-full bg-surface object-contain opacity-0"
                    onLoad={(event) => event.currentTarget.classList.remove('opacity-0')}
                    src={offer.image_url}
                    alt={title}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    fetchpriority={index === 0 ? 'high' : 'auto'}
                    decoding="async"
                    onError={(event) => {
                        event.currentTarget.style.display = 'none';
                    }}
                />
            )}
        </div>
    );
}
