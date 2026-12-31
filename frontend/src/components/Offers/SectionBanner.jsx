export default function SectionBanner({eyebrow, title, count, actions, children}) {
    return (
        <header className="section-banner flex flex-wrap items-center justify-between gap-4">
            <div>
                <span className="eyebrow">{eyebrow}</span>
                <h1 className="flex items-center gap-3">
                    {title}
                    {count != null && <span className="heading-count">{count}</span>}
                </h1>
                {children && <p>{children}</p>}
            </div>
            {actions}
        </header>
    );
}
