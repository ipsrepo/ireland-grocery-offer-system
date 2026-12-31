export default function FilterGroup({label, children}) {
    return (
        <div className="space-y-2">
      <span className="block text-[10px] font-bold uppercase tracking-wide text-filter-label">
        {label}
      </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
                {children}
            </div>
        </div>
    );
}
