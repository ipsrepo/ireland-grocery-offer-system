import {Link} from 'react-router-dom';
import {paths} from '../../app/paths.js';
import {useEffect, useState} from 'react';
import {getSummary} from '../../services/offers.service.js';

export function MarketSummary() {
    const [summary, setSummary] = useState(null);
    useEffect(() => {
        const controller = new AbortController();
        getSummary(controller.signal)
            .then(setSummary)
            .catch(() => {
            });
        return () => controller.abort();
    }, []);
    return (
        <section className="market-hero">
            <div>
                <p className="eyebrow">SMARTER GROCERY SHOPPING</p>
                <h1>Fresh finds. Bigger savings.</h1>
                <p>Explore Irish grocery promotions, compare prices and build your shortlist.</p>
                <div className="hero-actions">
                    <Link className="cta" to={paths.best}>
                        Find deals for me →
                    </Link>
                    <Link className="hero-link" to={paths.hot}>
                        Explore hot offers →
                    </Link>
                </div>
            </div>
            {summary && (
                <div className="market-stats">
                    {[
                        [summary.total_offers, 'Offers'],
                        [summary.retailer_count, 'Retailers'],
                        [summary.category_count, 'Categories'],
                    ].map(([value, label]) => (
                        <div key={label}>
                            <strong>{Number(value).toLocaleString()}</strong>
                            <span>{label}</span>
                        </div>
                    ))}
                </div>
            )}
            {summary?.last_updated && (
                <small>
                    Last import: {new Date(summary.last_updated).toLocaleString('en-IE')}
                </small>
            )}
        </section>
    );
}
