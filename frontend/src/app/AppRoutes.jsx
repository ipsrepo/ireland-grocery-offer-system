import {useEffect} from 'react';
import {Navigate, Route, Routes, useLocation, useParams} from 'react-router-dom';
import HotOffersPage from '../pages/HotOffersPage.jsx';
import OffersPage from '../pages/OffersPage.jsx';
import BestDealsPage from '../pages/BestDealsPage.jsx';
import ShortlistPage from '../pages/ShortlistPage.jsx';

import {paths} from './paths.js';

import OfferDetailsPage from '../pages/OfferDetailsPage.jsx';

function OfferRoute() {
    const {offerId} = useParams();
    if (!/^\d+$/.test(offerId)) return <Navigate to={paths.current} replace/>;
    return <OfferDetailsPage key={offerId} offerId={offerId}/>;
}

function CurrentOffers({selection}) {
    const {hash} = useLocation();
    // Keep bookmarks from the original hash navigation working.
    const legacy = ['best', 'current', 'hot', 'shortlist'].find(
        (key) => hash === '#' + key,
    );
    if (legacy) return <Navigate to={paths[legacy]} replace/>;
    return <OffersPage selection={selection}/>;
}

export default function AppRoutes({selection}) {
    const {pathname} = useLocation();

    useEffect(() => {
        window.scrollTo({top: 0, behavior: 'instant'});
    }, [pathname]);

    return (
        <Routes>
            <Route path={paths.current} element={<CurrentOffers selection={selection}/>}/>
            <Route path={paths.best} element={<BestDealsPage selection={selection}/>}/>
            <Route path={paths.hot} element={<HotOffersPage selection={selection}/>}/>
            <Route path={paths.shortlist} element={<ShortlistPage selection={selection}/>}/>
            <Route path={paths.detail} element={<OfferRoute/>}/>
            <Route path="*" element={<Navigate to={paths.current} replace/>}/>
        </Routes>
    );
}
