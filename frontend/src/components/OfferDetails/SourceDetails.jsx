import Detail from './Detail.jsx';
import displayText from '../../utils/displayText.js';

function labelFor(key) {
    return key.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function SourceDetails({offer}) {
    const sourceDetails = Object.entries(offer.source_data || {}).filter(([, value]) =>
        displayText(value),
    );
    if (!sourceDetails.length) return null;
    return (
        <section className="mt-8 rounded-xl border border-line bg-surface px-5">
            <h2 className="mb-1 mt-4 font-display text-lg font-bold">
                All collected source details
            </h2>
            <dl className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                {sourceDetails.map(([key, value]) => (
                    <Detail key={key} label={labelFor(key)} value={value}/>
                ))}
            </dl>
        </section>
    );
}
