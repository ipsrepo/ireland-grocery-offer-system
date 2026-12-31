import displayText from '../../utils/displayText.js';

export default function Detail({label, value}) {
    const text = displayText(value);
    if (!text) return null;
    return (
        <div className="min-w-0 [overflow-wrap:anywhere] border-b border-line py-3 last:border-0">
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="mb-0 mt-1 text-sm text-ink">{text}</dd>
        </div>
    );
}
