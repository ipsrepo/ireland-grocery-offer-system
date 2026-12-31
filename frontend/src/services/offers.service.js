import {latestEndDatePage} from './latestEndDate.js';

const API_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');

async function getJson(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, options);
    if (!response.ok) {
        const detail = await response.json().catch(() => ({}));
        throw new Error(detail.error || 'Could not load grocery offers.');
    }
    return response.json();
}

export function getOffer(id, signal) {
    return getJson(`/api/offers/${encodeURIComponent(id)}`, {signal});
}

export function getOfferFilters() {
    return getJson('/api/offers/filters');
}

function fetchPage(options) {
    if (options.sort === 'ending_desc') return latestEndDatePage(options, requestPage);
    return requestPage(options);
}

function requestPage({
                         page,
                         limit,
                         query,
                         retailer,
                         category,
                         offerType,
                         sort,
                         maxPrice,
                         signal,
                     }) {
    const params = new URLSearchParams({page, limit});
    if (sort) params.set('sort', sort);
    if (maxPrice !== '' && maxPrice != null) params.set('max_price', maxPrice);
    if (query.trim()) params.set('q', query.trim());
    if (retailer) params.set('retailer', retailer);
    if (category) params.set('category', category);
    if (offerType) params.set('offer_type', offerType);
    return getJson(`/api/offers?${params}`, {signal});
}

async function loadRankedOffer(recommendation, signal) {
    try {
        const details = await getOffer(recommendation.id, signal);
        return {...recommendation, ...details, score: recommendation.score};
    } catch (error) {
        if (error.name === 'AbortError') throw error;
        // Keep the ranked result available if its full pricing cannot be loaded.
        return recommendation;
    }
}

export async function getRecommendations(preferences, signal) {
    const params = new URLSearchParams(preferences);
    const response = await getJson(`/api/offers/recommendations?${params}`, {signal});
    const data = await Promise.all(
        response.data.map((offer) => loadRankedOffer(offer, signal)),
    );
    return {...response, data};
}

export function getSummary(signal) {
    return getJson('/api/offers/summary', {signal});
}

// The API accepts one category per request. Merge only the prefixes needed for this page.
export async function getOffers({categories = [], ...options}) {
    if (categories.length < 2) return fetchPage({...options, category: categories[0]});
    const {page, limit, sort} = options;
    const end = page * limit;
    const batch = Math.min(end, 60);
    const groups = await Promise.all(
        categories.map(async (category) => {
            const read = (page) => fetchPage({...options, category, limit: batch, page});
            const {data, pagination} = await read(1);
            const total = Number(pagination.total);
            for (let next = 2; (next - 1) * batch < Math.min(total, end); next++) {
                data.push(...(await read(next)).data);
            }
            return {data, total};
        }),
    );
    const total = groups.reduce((sum, group) => sum + group.total, 0);
    const field = {
        price_asc: 'price',
        price_desc: 'price',
        discount: 'discount_percent',
        ending: 'end_date',
        ending_desc: 'end_date',
        name: 'product_name',
    }[sort];
    const direction = ['price_desc', 'discount', 'ending_desc'].includes(sort) ? -1 : 1;
    const rows = groups.flatMap((group) =>
        group.data.map((offer, rank) => ({offer, rank})),
    );
    rows.sort((a, b) => {
        // Interleave each category's retailer-balanced results by default.
        if (!field) return a.rank - b.rank;
        const x = a.offer[field],
            y = b.offer[field];
        if (x == null || y == null) return Number(x == null) - Number(y == null);
        const order =
            field === 'product_name' || field === 'end_date'
                ? x.localeCompare(y, 'en-IE')
                : Number(x) - Number(y);
        return direction * order || a.offer.id - b.offer.id;
    });
    return {
        data: rows.slice(end - limit, end).map((row) => row.offer),
        pagination: {page, limit, total, pages: Math.ceil(total / limit)},
    };
}
