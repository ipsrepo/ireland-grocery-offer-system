import {useEffect, useState} from 'react';
import {getOfferFilters, getOffers} from '../services/offers.service.js';

const PAGE_SIZE = 24;

export default function useOffers({
                                      enabled = true, loadFilters = true, defaultSort = '',
                                  } = {}) {
    const [offers, setOffers] = useState([]);
    const [filters, setFilters] = useState({retailers: [], categories: []});
    const [query, setQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const [sort, setSort] = useState(defaultSort);
    const [maxPrice, setMaxPrice] = useState('');
    const [retailer, setRetailer] = useState('');
    const [categories, setCategories] = useState([]);
    const [offerType, setOfferType] = useState('');
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({pages: 1, total: 0});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!loadFilters) return;
        getOfferFilters()
            .then(setFilters)
            .catch((requestError) => {
                console.error('Unable to load grocery offer filters:', requestError);
            });
    }, [loadFilters]);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedQuery(query), 300);
        return () => clearTimeout(timer);
    }, [query]);

    useEffect(() => {
        if (!enabled) return;
        const controller = new AbortController();
        setLoading(true);
        setError('');

        getOffers({
            page,
            limit: PAGE_SIZE,
            query: debouncedQuery,
            sort,
            maxPrice,
            retailer,
            categories,
            offerType,
            signal: controller.signal,
        })
            .then((result) => {
                if (controller.signal.aborted) return;
                setOffers(result.data);
                setPagination(result.pagination);
            })
            .catch((requestError) => {
                if (requestError.name !== 'AbortError') setError(requestError.message);
            })
            .finally(() => {
                if (!controller.signal.aborted) setLoading(false);
            });

        return () => controller.abort();
    }, [enabled, debouncedQuery, retailer, categories, offerType, page, sort, maxPrice]);

    function changeFilter(setter, value) {
        setter(value);
        setPage(1);
    }

    function updateFilter(setter) {
        return (event) => changeFilter(setter, event.target.value);
    }

    function clearFilters() {
        setQuery('');
        setSort(defaultSort);
        setMaxPrice('');
        setRetailer('');
        setCategories([]);
        setOfferType('');
        setPage(1);
    }

    return {
        sort,
        setSort,
        maxPrice,
        setMaxPrice,
        offers,
        filters,
        query,
        setQuery,
        retailer,
        setRetailer,
        offerType,
        setOfferType,
        categories,
        setCategories,
        page,
        setPage,
        pagination,
        loading,
        error,
        changeFilter,
        updateFilter,
        clearFilters,
    };
}
