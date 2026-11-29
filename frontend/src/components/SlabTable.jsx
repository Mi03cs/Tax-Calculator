import { formatCurrency, formatPercentage } from "../utils/format";

export default function SlabTable({ slabs = [], emptyMessage = "No taxable amount in any slab yet." }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800">
      <div className="border-b border-slate-800 bg-slate-950/60 px-4 py-3">
        <p className="text-sm font-semibold text-slate-200">Marginal slab breakdown</p>
        <p className="mt-0.5 text-xs text-slate-500">Amounts and rates follow the selected tax year.</p>
      </div>

      {slabs.length === 0 ? (
        <p className="px-4 py-6 text-center text-sm text-slate-500">{emptyMessage}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Slab</th>
                <th className="px-4 py-3 text-right font-medium">Taxable in slab</th>
                <th className="px-4 py-3 text-right font-medium">Rate</th>
                <th className="px-4 py-3 text-right font-medium">Tax</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {slabs.map((slab) => (
                <tr key={slab.label} className="text-slate-300">
                  <td className="px-4 py-3 text-xs text-slate-400">{slab.label}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(slab.taxable_amount)}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-cyan-200">
                    {formatPercentage(slab.rate)}
                  </td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums text-white">
                    {formatCurrency(slab.tax_amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
