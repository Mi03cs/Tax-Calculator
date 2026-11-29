export const NAV_ITEMS = [
  { id: "salary", label: "Salary Tax", icon: "📊" },
  { id: "business", label: "Business Income", icon: "📈" },
  { id: "property", label: "Property Tax", icon: "🏠" },
  { id: "gst", label: "GST Calculator", icon: "🧾" },
  { id: "direct", label: "Direct Tax", icon: "➕" },
  { id: "breakdown", label: "Breakdown", icon: "🔍" },
];

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-slate-800/80 bg-slate-950/80 backdrop-blur lg:sticky lg:top-0 lg:h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="hidden border-b border-slate-800/80 px-6 py-6 lg:block">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/15 text-xl ring-1 ring-cyan-300/30">
            💰
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">Pakistan</p>
            <p className="text-lg font-semibold text-white">Tax Calculator</p>
          </div>
        </div>
        <p className="mt-5 text-xs leading-relaxed text-slate-500">
          The desktop rules you already trust, rebuilt as a fast browser dashboard.
        </p>
      </div>

      <nav
        aria-label="Calculator navigation"
        className="no-scrollbar flex gap-2 overflow-x-auto p-3 lg:flex-col lg:gap-1 lg:p-4"
      >
        {NAV_ITEMS.map((item) => {
          const selected = active === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-current={selected ? "page" : undefined}
              className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition lg:w-full ${
                selected
                  ? "bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-300/30"
                  : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
              }`}
            >
              <span aria-hidden="true" className="text-base">{item.icon}</span>
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="hidden px-6 py-5 text-xs leading-relaxed text-slate-600 lg:mt-auto lg:block">
        <p className="font-semibold text-slate-400">Java-parity engine</p>
        <p className="mt-1">Tax years 2020–2026 · PKR formatting · detailed reports</p>
      </div>
    </aside>
  );
}
