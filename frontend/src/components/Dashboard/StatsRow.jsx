import Icon from '../UI/Icon.jsx';

const stats = [
    {
        key: 'total_offers',
        label: 'offers to explore',
        icon: 'spark',
        style: 'bg-stats-gold text-stats-gold-ink',
    },
    {
        key: 'retailer_count',
        label: 'local favourites',
        icon: 'basket',
        style: 'bg-leaf-100 text-leaf-700',
    },
];

export default function StatsRow({summary}) {
    return (
        <section
            className="flex flex-wrap items-center gap-y-4 rounded-2xl border border-stats bg-surface px-4 py-5 shadow-card sm:px-6"
            aria-label="Offer statistics"
        >
            {stats.map((stat, index) => (
                <div
                    key={stat.key}
                    className={`flex min-w-1/2 items-center gap-3 pr-3 sm:min-w-[24%] sm:pr-6 ${index > 0 ? 'border-l border-line pl-3 sm:pl-6' : ''}`}
                >
          <span
              className={`grid h-[38px] w-[38px] shrink-0 place-items-center rounded-xl ${stat.style}`}
          >
            <Icon name={stat.icon} size={19}/>
          </span>
                    <span className="flex flex-col gap-0.5">
            <strong className="font-display text-xl font-extrabold tracking-tight">
              {summary?.[stat.key] ?? '—'}
            </strong>
            <span className="text-[11px] text-muted">{stat.label}</span>
          </span>
                </div>
            ))}
            <div className="flex min-w-1/2 items-center gap-3 border-l border-line pl-3 sm:min-w-[24%] sm:pl-6">
        <span
            className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-xl bg-stats-coral font-display text-[19px] font-bold text-stats-coral-ink">
          %
        </span>
                <span className="flex flex-col gap-0.5">
          <strong className="font-display text-xl font-extrabold tracking-tight">
            {summary?.average_discount ? `${summary.average_discount}%` : '—'}
          </strong>
          <span className="text-[11px] text-muted">average savings</span>
        </span>
            </div>
            <p className="ml-auto hidden text-right font-display text-xs font-bold leading-relaxed text-stats-copy md:block">
                A little more joy
                <br/>
                in every basket <span className="text-coral">↗</span>
            </p>
        </section>
    );
}
