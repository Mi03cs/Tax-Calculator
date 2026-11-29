export default function Header({ title, description }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">Tax lab</p>
          <h1 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{title}</h1>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">{description}</p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-200">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Rules 2020–2026
        </div>
      </div>
    </header>
  );
}
