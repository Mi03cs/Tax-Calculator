import { formatCurrency, formatPercentageValue } from "../utils/format";
import { downloadTaxReport } from "../utils/report";
import ResultCard from "./ResultCard";
import SlabTable from "./SlabTable";

export default function BreakdownPanel({ result }) {
  if (!result) {
    return (
      <div className="glass-card flex min-h-[340px] flex-col items-center justify-center px-6 py-12 text-center">
        <span aria-hidden="true" className="text-4xl">📊</span>
        <h2 className="mt-4 text-lg font-semibold text-white">No breakdown yet</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
          Calculate a salary or business tax first. The full gross income, deductions, taxable income,
          marginal slabs, rebate, surcharge, and take-home split will appear here.
        </p>
      </div>
    );
  }

  const tax = Math.max(0, result.final_tax);
  const takeHome = Math.max(0, result.net_take_home);
  const total = tax + takeHome || 1;
  const taxShare = (tax / total) * 100;
  const takeHomeShare = (takeHome / total) * 100;

  return (
    <div className="space-y-5">
      <ResultCard
        title={`${formatCurrency(result.final_tax)} final tax`}
        subtitle={`${result.calculation_type === "salary" ? "Salary" : "Business"} · Tax year ${result.tax_year}`}
        onDownload={() => downloadTaxReport(result)}
        rows={[
          { label: "Gross income", value: formatCurrency(result.gross_income) },
          { label: "Total deductions", value: formatCurrency(result.total_deductions) },
          { label: "Taxable income", value: formatCurrency(result.taxable_income) },
          { label: "Tax before rebate", value: formatCurrency(result.total_tax_before_rebate) },
          { label: "Rebate", value: formatCurrency(result.rebate_amount), tone: "positive" },
          { label: "Surcharge", value: formatCurrency(result.surcharge_amount), tone: "negative" },
          { label: "Final tax", value: formatCurrency(result.final_tax), emphasis: true },
          {
            label: "Net take-home",
            value: formatCurrency(result.net_take_home),
            tone: result.net_take_home < 0 ? "negative" : "positive",
          },
          { label: "Effective rate", value: formatPercentageValue(result.effective_rate, 2) },
        ]}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>Tax vs take-home</span>
            <span className="tabular-nums">{formatPercentageValue(result.effective_rate, 2)} effective</span>
          </div>
          <div className="flex h-4 overflow-hidden rounded-full border border-slate-800 bg-slate-950">
            <div className="bg-rose-400/80 transition-all" style={{ width: `${taxShare}%` }} />
            <div className="bg-emerald-400/80 transition-all" style={{ width: `${takeHomeShare}%` }} />
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /> Tax {formatCurrency(tax)}
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" /> Take-home {formatCurrency(takeHome)}
            </span>
          </div>
        </div>

        <div className="mt-5">
          <SlabTable slabs={result.slab_breakdown} />
        </div>
      </ResultCard>
    </div>
  );
}
