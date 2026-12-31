const paths = {
    heart: (
        <path d="M20.8 8.6c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.6 4.6 0 0 1 8.8-2 4.6 4.6 0 0 1 8.8 2Z"/>
    ),
    flame: (
        <path d="M12 3c1 5 7 6 7 12a7 7 0 0 1-14 0c0-3 2-5 4-7 0 3 1 4 2 4 2-3 2-6 1-9Z"/>
    ),
    grid: (
        <>
            <rect x="3" y="3" width="7" height="7" rx="1"/>
            <rect x="14" y="3" width="7" height="7" rx="1"/>
            <rect x="3" y="14" width="7" height="7" rx="1"/>
            <rect x="14" y="14" width="7" height="7" rx="1"/>
        </>
    ),
    list: <path d="M4 5h16M4 12h16M4 19h16"/>,
    search: (
        <>
            <circle cx="11" cy="11" r="7"/>
            <path d="m20 20-4-4"/>
        </>
    ),
    basket: (
        <>
            <path d="m5 9 2 11h10l2-11H5Z"/>
            <path d="m9 9 3-6 3 6M9 13v3m6-3v3"/>
        </>
    ),
    pin: (
        <>
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
            <circle cx="12" cy="10" r="2.5"/>
        </>
    ),
    arrow: (
        <>
            <path d="M5 12h14"/>
            <path d="m13 6 6 6-6 6"/>
        </>
    ),
    filter: (
        <>
            <path d="M4 7h16M7 12h10m-7 5h4"/>
            <circle cx="8" cy="7" r="1" fill="currentColor"/>
            <circle cx="16" cy="12" r="1" fill="currentColor"/>
        </>
    ),
    spark: (
        <>
            <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/>
            <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/>
        </>
    ),
};

export default function Icon({name, size = 20, className = ''}) {
    return (
        <svg
            className={className}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name] || null}
        </svg>
    );
}
