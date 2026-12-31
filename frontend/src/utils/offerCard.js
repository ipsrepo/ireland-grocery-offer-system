import {formatMoney, offerExpiry} from './formatters.js';

function offerLabel(offer) {
    const group = offer.promotion_group || offer.offer_category;
    if (group === 'MULTI_BUY') return 'MULTI-BUY';
    if (group === 'HALF_PRICE') return 'HALF PRICE';
    if (group === 'SAVE_AMOUNT') return 'SAVE';
    if (group === 'LOYALTY_PRICE') return 'LOYALTY PRICE';
    if (group === 'BUNDLE_OFFER') return 'BUNDLE DEAL';
    if (group === 'PRICE_REDUCTION') return 'PRICE REDUCED';
    return '';
}

function loyaltyProgram(offer) {
    const retailer = (offer.retailer || '').toLowerCase().replace(/\s/g, '');
    const loyalty =
        [
            offer.promotion_group,
            offer.offer_category,
            offer.offer_mechanic,
            offer.promotion_access_type,
        ].some((value) => /^loyalty(_price|_only)?$/i.test(value)) ||
        /^(true|yes|1)$/i.test(offer.loyalty_required) ||
        Number(offer.loyalty_price) > 0;
    const details = [
        offer.loyalty_program,
        offer.promotion_type,
        offer.offer_description,
    ].join(' ');
    if (retailer.startsWith('tesco') && (loyalty || /club[ _-]*card/i.test(details)))
        return 'Clubcard';
    if (retailer.startsWith('supervalu') && (loyalty || /real[ _-]*rewards/i.test(details)))
        return 'Real Rewards';
    return null;
}

export function getBadge(offer) {
    const program = loyaltyProgram(offer);
    return {program, label: program || offerLabel(offer)};
}

export function getMemberPrice(offer) {
    const description = (offer.offer_description || '').trim();
    const quantity = Number(offer.minimum_quantity);
    const bundle =
        quantity > 1 && Number(offer.bundle_price) > 0
            ? quantity + ' for ' + formatMoney(offer.bundle_price)
            : null;
    const advertised = description.match(
        /(?:\b\d+\s+for\s+)?(?:€\s*\d+(?:[.,]\d{1,2})?|\d+c\b)/i,
    )?.[0];
    const deal =
        bundle ||
        (advertised && /for/i.test(advertised)
            ? advertised
            : formatMoney(offer.loyalty_price) || advertised);
    const regular = formatMoney(offer.original_price);
    return {deal, regular: regular === deal ? null : regular};
}

function getSavings(offer) {
    const price = Number(offer.price);
    const originalPrice = Number(offer.original_price);
    const saving = offer.price != null && originalPrice > price ? originalPrice - price : 0;
    const discount =
        saving > 0
            ? Math.round((saving / originalPrice) * 100)
            : Math.round(Number(offer.discount_percent) || 0);
    return {saving, discount};
}

export function getCardDetails(offer) {
    const program = loyaltyProgram(offer);
    const title = offer.product_name || 'Grocery offer';
    const rawDescription = offer.offer_description || '';
    const description =
        rawDescription.toLowerCase().startsWith(title.toLowerCase()) ||
        /^\d+(?:\.\d+)?%?$/.test(rawDescription.trim())
            ? ''
            : rawDescription;
    const expiry = offerExpiry(offer.end_date);
    const unitPrice = offer.source_data?.pricing_price_per_unit_text;
    return {program, title, description, expiry, unitPrice, ...getSavings(offer)};
}
