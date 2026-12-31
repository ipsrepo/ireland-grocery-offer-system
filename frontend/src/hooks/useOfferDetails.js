import {useEffect, useState} from 'react';
import {getOffer} from '../services/offers.service.js';

export default function useOfferDetails(offerId) {
    const [offer, setOffer] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        getOffer(offerId, controller.signal)
            .then(setOffer)
            .catch((requestError) => {
                if (requestError.name !== 'AbortError') setError(requestError.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });
        return () => controller.abort();
    }, [offerId]);
    return {offer, error, loading};
}
