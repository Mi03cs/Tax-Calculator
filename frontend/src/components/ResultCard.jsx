import Button from "./Button";

export default function ResultCard({
  title,
  subtitle,
  rows = [],
  loading = false,
  onDownload,
  downloadLabel = "Download report",
  children,
}) {
  return (
    <section className="glass-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 px-5 py-4">
        <div>
          <p className="subtle-label">Result</p>
          <h3 className="mt-1 text-lg font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {onDownload && (
          <Button type="button" variant="secondary" onClick={onDownload} className="px-3 py-2 text-xs">
            ↓ {downloadLabel}
          </Button>
        )}
      </div>

      <div className="p-5">
        {loading ? (
          <div className="py-10 text-center text-sm text-slate-400">Calculating your breakdown…</div>
        ) : (
          <>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className={`rounded-xl border px-4 py-3 ${
                    row.emphasis
                      ? "border-cyan-400/30 bg-cyan-400/10"
                      : "border-slate-800 bg-slate-950/40"
                  }`}
                >
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{row.label}</dt>
                  <dd
                    className={`mt-1.5 text-lg font-semibold tabular-nums ${
                      row.tone === "positive"
                        ? "text-emerald-300"
                        : row.tone === "negative"
                          ? "text-rose-300"
                          : row.emphasis
                            ? "text-cyan-200"
                            : "text-slate-100"
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
            {children && <div className="mt-5">{children}</div>}
          </>
        )}
      </div>
    </section>
  );
}
