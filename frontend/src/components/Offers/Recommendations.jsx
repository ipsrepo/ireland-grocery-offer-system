import ProductResults from './ProductResults.jsx';
import {useState} from 'react';
import {getRecommendations} from '../../services/offers.service.js';

function RankingScore({score}) {
    return (
        <div className="flex items-center justify-between gap-2 bg-[var(--selected)] px-4 py-2 text-price">
            <span className="text-sm font-semibold">Ranking score</span>
            <strong className="whitespace-nowrap text-2xl font-extrabold tabular-nums">
                {Math.round(Number(score) * 100)}
                <span className="text-sm font-semibold">/100</span>
            </strong>
        </div>
    );
}

export function Recommendations({filters, selection}) {
    const [category, setCategory] = useState('');
    const [retailer, setRetailer] = useState('');
    const [budget, setBudget] = useState('10');
    const [results, setResults] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function submit(event) {
        event.preventDefault();
        setLoading(true);
        setError('');
        setResults(null);
        try {
            const response = await getRecommendations({
                category,
                retailer,
                max_price: budget,
            });
            setResults(response.data);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <section className="tool-panel recommendation-panel">
                <h2>Tell us what you are looking for</h2>
                <p className="tool-note">
                    Preference-based ranking: 40% category match, 35% discount, 25% affordability.
                    Retailer and maximum listed price are hard filters.
                </p>
                <form className="tool-row" onSubmit={submit}>
                    <label>
                        Preferred category
                        <select value={category} onChange={(e) => setCategory(e.target.value)}>
                            <option value="">Any category</option>
                            {filters.categories.map((x) => (
                                <option key={x}>{x}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Retailer
                        <select value={retailer} onChange={(e) => setRetailer(e.target.value)}>
                            <option value="">Any retailer</option>
                            {filters.retailers.map((x) => (
                                <option key={x}>{x}</option>
                            ))}
                        </select>
                    </label>
                    <label>
                        Max price per offer (€)
                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            required
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                        />
                    </label>
                    <button className="primary-button" disabled={loading}>
                        {loading ? 'Finding deals…' : 'Find recommendations'}
                    </button>
                </form>
                {error && <p role="alert">{error}</p>}
            </section>
            {results && (
                <div className="mt-5">
                    {results.length ? (
                        <ProductResults
                            offers={results}
                            selection={selection}
                            renderHeader={(offer) => <RankingScore score={offer.score}/>}
                        />
                    ) : (
                        <p>No matching offers.</p>
                    )}
                </div>
            )}
        </>
    );
}
