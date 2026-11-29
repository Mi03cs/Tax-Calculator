import { useMemo, useState } from "react";

import api from "../services/api";
import { formatCurrency, formatInputNumber, formatPercentage, toApiNumber } from "../utils/format";
import { collectErrors, validateNonNegativeNumber } from "../utils/validation";
import Button from "./Button";
import ErrorAlert from "./ErrorAlert";
import Field from "./Field";
import LoadingSpinner from "./LoadingSpinner";
import ResultCard from "./ResultCard";
import SelectField from "./SelectField";

const RATE_OPTIONS = [
  { value: "0.18", label: "18% (Standard)" },
  { value: "0.10", label: "10% (Reduced)" },
  { value: "0.05", label: "5% (Reduced)" },
  { value: "0", label: "0% (Exempt)" },
];

function initialForm() {
  return { net_amount: "", gst_rate: "0.18" };
}

export default function GstCalculator() {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const errors = useMemo(
    () => collectErrors([["net_amount", validateNonNegativeNumber(form.net_amount, "Net amount")]]),
    [form.net_amount],
  );
  const showError = touched || submitted ? errors.net_amount : undefined;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (Object.keys(errors).length > 0) {
      setError("Please enter a valid net amount.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await api.calculateGst({
        net_amount: toApiNumber(form.net_amount),
        gst_rate: Number(form.gst_rate),
      });
      setResult(data);
    } catch (requestError) {
      setResult(null);
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setForm(initialForm());
    setTouched(false);
    setSubmitted(false);
    setResult(null);
    setError("");
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="glass-card overflow-hidden">
        <div className="border-b border-slate-800/80 px-5 py-4">
          <p className="subtle-label">Sales tax</p>
          <h2 className="mt-1 text-xl font-semibold text-white">GST / Sales Tax Calculator</h2>
          <p className="mt-1 text-xs text-slate-500">Net amount plus GST at the FBR rates used by the desktop app.</p>
        </div>

        <div className="space-y-6 p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field
              id="gst-net-amount"
              label="Net Amount (PKR)"
              value={form.net_amount}
              onChange={(value) => {
                setForm((previous) => ({ ...previous, net_amount: formatInputNumber(value) }));
                setTouched(true);
              }}
              placeholder="e.g., 5,000"
              prefix="PKR"
              error={showError}
            />
            <SelectField
              id="gst-rate"
              label="GST Rate"
              value={form.gst_rate}
              onChange={(value) => setForm((previous) => ({ ...previous, gst_rate: value }))}
              options={RATE_OPTIONS}
            />
          </div>

          <p className="text-xs leading-relaxed text-slate-500">
            Total is calculated as net amount + (net amount × rate). Removing GST reverses this with gross ÷ (1 + rate).
          </p>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
            <Button type="submit" disabled={loading}>
              Calculate GST
            </Button>
            <Button type="button" variant="secondary" onClick={handleClear} disabled={loading}>
              Reset form
            </Button>
            {loading && <LoadingSpinner />}
          </div>
        </div>
      </form>

      <ErrorAlert message={error} onDismiss={() => setError("")} />

      {result && (
        <ResultCard
          title={`${formatCurrency(result.total_amount)} gross total`}
          subtitle={`Applicable rate ${formatPercentage(result.applicable_rate)}`}
          loading={loading}
          rows={[
            { label: "Net amount", value: formatCurrency(result.net_amount) },
            { label: "GST rate", value: formatPercentage(result.gst_rate) },
            { label: "GST amount", value: formatCurrency(result.gst_amount), tone: "negative" },
            { label: "Gross total", value: formatCurrency(result.total_amount), emphasis: true },
          ]}
        />
      )}
    </div>
  );
}
