import { useMemo, useState } from "react";

import api from "../services/api";
import { formatCurrency, formatInputNumber, formatPercentage, toApiNumber } from "../utils/format";
import { collectErrors, validateNonNegativeNumber } from "../utils/validation";
import Button from "./Button";
import ErrorAlert from "./ErrorAlert";
import Field from "./Field";
import LoadingSpinner from "./LoadingSpinner";
import ResultCard from "./ResultCard";

const FIELDS = [
  ["fmv", "Fair Market Value (PKR)", "e.g., 30,000,000"],
  ["sale_price", "Sale Price (PKR)", "e.g., 40,000,000"],
  ["purchase_price", "Purchase Price (PKR)", "e.g., 20,000,000"],
];

function initialForm() {
  return { fmv: "", sale_price: "", purchase_price: "" };
}

export default function PropertyCalculator() {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const errors = useMemo(
    () =>
      collectErrors(
        FIELDS.map(([field, label]) => [
          field,
          validateNonNegativeNumber(form[field], label.replace(" (PKR)", "")),
        ]),
      ),
    [form],
  );

  const fieldError = (field) => (touched[field] || submitted ? errors[field] : undefined);

  const setField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: formatInputNumber(value) }));
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (Object.keys(errors).length > 0) {
      setError("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await api.calculateProperty({
        fmv: toApiNumber(form.fmv),
        sale_price: toApiNumber(form.sale_price),
        purchase_price: toApiNumber(form.purchase_price),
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
    setTouched({});
    setSubmitted(false);
    setResult(null);
    setError("");
  };

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="glass-card overflow-hidden">
        <div className="border-b border-slate-800/80 px-5 py-4">
          <p className="subtle-label">Property tax</p>
          <h2 className="mt-1 text-xl font-semibold text-white">Property Tax Calculator</h2>
          <p className="mt-1 text-xs text-slate-500">
            CVT, deemed rental income, capital gains, and advance tax at filer rates.
          </p>
        </div>

        <div className="space-y-6 p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {FIELDS.map(([field, label, placeholder]) => (
              <Field
                key={field}
                id={`property-${field}`}
                label={label}
                value={form[field]}
                onChange={(value) => setField(field, value)}
                placeholder={placeholder}
                prefix="PKR"
                error={fieldError(field)}
              />
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 text-xs leading-relaxed text-slate-500">
            CVT is 2% of FMV. Deemed rental tax applies 5% of FMV taxed at 20% only above PKR 25,000,000.
            CGT uses 4.5% / 5% / 5.5% by gain, and advance tax uses 1.5% / 2% / 2.5% by purchase price.
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
            <Button type="submit" disabled={loading}>
              Calculate property tax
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
          title={`${formatCurrency(result.total_tax)} total property tax`}
          subtitle="All component rates follow the original Java calculator."
          loading={loading}
          rows={[
            { label: "Fair market value", value: formatCurrency(result.fmv) },
            { label: "Realised gain", value: formatCurrency(result.gain) },
            { label: "Capital value tax", value: formatCurrency(result.capital_value_tax) },
            { label: "Deemed rental income", value: formatCurrency(result.deemed_rental_income) },
            { label: "Deemed rental tax", value: formatCurrency(result.deemed_rental_tax) },
            {
              label: "Capital gains tax",
              value: `${formatCurrency(result.capital_gains_tax)} (${formatPercentage(result.cgt_rate)})`,
            },
            {
              label: "Advance tax",
              value: `${formatCurrency(result.advance_tax)} (${formatPercentage(result.advance_tax_rate)})`,
            },
            { label: "Total tax", value: formatCurrency(result.total_tax), emphasis: true },
          ]}
        />
      )}
    </div>
  );
}
