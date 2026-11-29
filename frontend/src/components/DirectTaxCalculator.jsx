import { useState } from "react";

import api from "../services/api";
import { formatCurrency, formatInputNumber, toApiNumber } from "../utils/format";
import { validateLabel, validateNonNegativeNumber } from "../utils/validation";
import Button from "./Button";
import ErrorAlert from "./ErrorAlert";
import Field from "./Field";
import LoadingSpinner from "./LoadingSpinner";
import ResultCard from "./ResultCard";

function initialInput() {
  return { label: "", amount: "" };
}

export default function DirectTaxCalculator() {
  const [input, setInput] = useState(initialInput);
  const [components, setComponents] = useState([]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const addComponent = () => {
    const labelCheck = validateLabel(input.label);
    const amountCheck = validateNonNegativeNumber(input.amount, "Amount");
    if (!labelCheck.valid || !amountCheck.valid) {
      setError("Enter a valid type name and a positive amount.");
      return;
    }

    setComponents((previous) => [
      ...previous,
      { label: input.label.trim(), amount: toApiNumber(input.amount) },
    ]);
    setInput(initialInput());
    setError("");
    setResult(null);
  };

  const removeComponent = (index) => {
    setComponents((previous) => previous.filter((_, position) => position !== index));
    setResult(null);
  };

  const handleCalculate = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.calculateDirectTax({ components });
      setResult(data);
    } catch (requestError) {
      setResult(null);
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setComponents([]);
    setInput(initialInput());
    setResult(null);
    setError("");
  };

  return (
    <div className="space-y-5">
      <section className="glass-card overflow-hidden">
        <div className="border-b border-slate-800/80 px-5 py-4">
          <p className="subtle-label">Direct tax</p>
          <h2 className="mt-1 text-xl font-semibold text-white">Direct Tax Estimator</h2>
          <p className="mt-1 text-xs text-slate-500">Add labelled tax components and total them instantly.</p>
        </div>

        <div className="space-y-5 p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <Field
              id="direct-tax-label"
              label="Tax Type"
              value={input.label}
              onChange={(value) => setInput((previous) => ({ ...previous, label: value }))}
              placeholder="e.g., Income Tax"
              required={false}
            />
            <Field
              id="direct-tax-amount"
              label="Amount (PKR)"
              value={input.amount}
              onChange={(value) =>
                setInput((previous) => ({ ...previous, amount: formatInputNumber(value) }))
              }
              placeholder="e.g., 25,000"
              prefix="PKR"
              required={false}
            />
            <Button type="button" onClick={addComponent} className="md:mb-0">
              + Add
            </Button>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-4 py-3">
              <p className="text-sm font-semibold text-slate-200">Components</p>
              <span className="text-xs text-slate-500">{components.length} item(s)</span>
            </div>
            {components.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-slate-500">
                No components yet. Add a tax type and amount above.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left text-sm">
                  <thead className="bg-slate-900/60 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3 font-medium">Tax type</th>
                      <th className="px-4 py-3 text-right font-medium">Amount</th>
                      <th className="px-4 py-3 text-right font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {components.map((component, index) => (
                      <tr key={`${component.label}-${index}`} className="text-slate-300">
                        <td className="px-4 py-3">{component.label}</td>
                        <td className="px-4 py-3 text-right tabular-nums">{formatCurrency(component.amount)}</td>
                        <td className="px-4 py-3 text-right">
                          <Button
                            type="button"
                            variant="danger"
                            className="px-2.5 py-1.5 text-xs"
                            onClick={() => removeComponent(index)}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
            <Button type="button" onClick={handleCalculate} disabled={loading}>
              Calculate total
            </Button>
            <Button type="button" variant="secondary" onClick={handleClear} disabled={loading}>
              Clear all
            </Button>
            {loading && <LoadingSpinner />}
          </div>
        </div>
      </section>

      <ErrorAlert message={error} onDismiss={() => setError("")} />

      {result && (
        <ResultCard
          title={`${formatCurrency(result.total)} estimated direct tax`}
          subtitle={`${result.component_count} component(s) included`}
          loading={loading}
          rows={[
            { label: "Components", value: String(result.component_count) },
            { label: "Estimated total", value: formatCurrency(result.total), emphasis: true },
          ]}
        />
      )}
    </div>
  );
}
