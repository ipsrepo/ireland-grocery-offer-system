export const paths = {
    current: '/',
    best: '/best-deals',
    hot: '/hot-offers',
    shortlist: '/shortlist',
    detail: '/offers/:offerId',
};

export function offerPath(id) {
    return '/offers/' + encodeURIComponent(id);
}
