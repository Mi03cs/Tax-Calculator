import { useState } from "react";

import BreakdownPanel from "./components/BreakdownPanel";
import DirectTaxCalculator from "./components/DirectTaxCalculator";
import GstCalculator from "./components/GstCalculator";
import Header from "./components/Header";
import IncomeTaxForm from "./components/IncomeTaxForm";
import PropertyCalculator from "./components/PropertyCalculator";
import Sidebar from "./components/Sidebar";

const PAGE_COPY = {
  salary: {
    title: "Salary Tax",
    description: "Gross salary, deductions, relief, rebates, and surcharge in one pass.",
  },
  business: {
    title: "Business Income",
    description: "Non-salaried income taxed with the same FBR slab tables and relief rules.",
  },
  property: {
    title: "Property Tax",
    description: "CVT, deemed rental income, capital gains, and advance tax.",
  },
  gst: {
    title: "GST Calculator",
    description: "Add sales tax at 18%, 10%, 5%, or 0%.",
  },
  direct: {
    title: "Direct Tax Estimator",
    description: "Collect direct tax components and see the combined liability.",
  },
  breakdown: {
    title: "Detailed Breakdown",
    description: "Inspect the last income-tax result and export a text report.",
  },
};

const STATS = [
  { label: "Supported years", value: "2020–2026", note: "Finance Act slab tables" },
  { label: "Calculators", value: "5", note: "Salary to direct tax" },
  { label: "Money format", value: "PKR", note: "Two-decimal precision" },
];

export default function App() {
  const [active, setActive] = useState("salary");
  const [lastIncomeResult, setLastIncomeResult] = useState(null);

  const handleIncomeResult = (result) => {
    if (result && Array.isArray(result.slab_breakdown)) {
      setLastIncomeResult(result);
    }
  };

  const copy = PAGE_COPY[active] || PAGE_COPY.salary;

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.08),transparent_30%)]"
      />

      <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col lg:flex-row">
        <Sidebar active={active} onSelect={setActive} />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header title={copy.title} description={copy.description} />

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
            <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.label} className="glass-card px-4 py-3">
                  <p className="subtle-label">{stat.label}</p>
                  <p className="mt-1.5 text-lg font-semibold text-white">{stat.value}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{stat.note}</p>
                </div>
              ))}
            </div>

            {active === "salary" && (
              <IncomeTaxForm key="salary" kind="salary" onResult={handleIncomeResult} />
            )}
            {active === "business" && (
              <IncomeTaxForm key="business" kind="business" onResult={handleIncomeResult} />
            )}
            {active === "property" && <PropertyCalculator />}
            {active === "gst" && <GstCalculator />}
            {active === "direct" && <DirectTaxCalculator />}
            {active === "breakdown" && <BreakdownPanel result={lastIncomeResult} />}
          </main>

          <footer className="border-t border-slate-800/80 px-4 py-5 text-xs text-slate-600 sm:px-6 lg:px-8">
            Original JavaFX rules, now served by FastAPI and rendered with React. Built by Noor-ul-Eman.
          </footer>
        </div>
      </div>
    </div>
  );
}
