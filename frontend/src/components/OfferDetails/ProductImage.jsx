import {useState} from 'react';

export default function ProductImage({offer}) {
    const [failed, setFailed] = useState(false);
    const showImage = offer.image_url && !failed;

    return (
        <div className="grid h-[300px] min-w-0 place-items-center overflow-hidden rounded-2xl border border-line bg-surface p-6 sm:h-[420px]">
            {showImage ? (
                <img
                    className="h-full min-h-0 w-full object-contain"
                    src={offer.image_url}
                    alt={offer.product_name || 'Grocery product'}
                    fetchpriority="high"
                    decoding="async"
                    onError={() => setFailed(true)}
                />
            ) : (
                <span className="text-sm text-muted">Image unavailable</span>
            )}
        </div>
    );
}
