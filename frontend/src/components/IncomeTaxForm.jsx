import { useMemo, useState } from "react";

import api from "../services/api";
import { formatCurrency, formatInputNumber, formatPercentageValue, toApiNumber } from "../utils/format";
import { downloadTaxReport } from "../utils/report";
import { collectErrors, validateAge, validateNonNegativeNumber } from "../utils/validation";
import Button from "./Button";
import CheckboxField from "./CheckboxField";
import ErrorAlert from "./ErrorAlert";
import Field from "./Field";
import LoadingSpinner from "./LoadingSpinner";
import ResultCard from "./ResultCard";
import SelectField from "./SelectField";
import SlabTable from "./SlabTable";

const TAX_YEAR_OPTIONS = [2026, 2025, 2024, 2023, 2022, 2021, 2020].map((year) => ({
  value: String(year),
  label: String(year),
}));

const CONFIG = {
  salary: {
    title: "Salary Tax Calculator",
    subtitle: "Salaried individuals and pensioners · exact Java slab rules",
    primaryField: "annual_salary",
    primaryLabel: "Annual Salary (PKR)",
    primaryPlaceholder: "e.g., 1,200,000",
    pensionerDescription: "Tax only other income when age is 70–74.",
    surchargeNote: "A 9% surcharge applies when taxable income exceeds PKR 10,000,000.",
    calculate: api.calculateSalary,
  },
  business: {
    title: "Business / Non-Salaried Tax Calculator",
    subtitle: "Business, freelance, and other non-salaried income",
    primaryField: "business_income",
    primaryLabel: "Business Income (PKR)",
    primaryPlaceholder: "e.g., 2,500,000",
    pensionerDescription: "Keep business income taxable when age is 70–74.",
    surchargeNote: "A 10% surcharge applies when taxable income exceeds PKR 10,000,000.",
    calculate: api.calculateBusiness,
  },
};

function initialForm() {
  return {
    annual_salary: "",
    business_income: "",
    other_income: "",
    zakat: "",
    donations: "",
    medical_allowance: "",
    age: "",
    is_teacher_or_researcher: false,
    is_pensioner: false,
    tax_year: "2026",
  };
}

export default function IncomeTaxForm({ kind = "salary", onResult }) {
  const config = CONFIG[kind] || CONFIG.salary;
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const errors = useMemo(() => {
    const fields = [
      [config.primaryField, validateNonNegativeNumber(form[config.primaryField], config.primaryLabel.replace(" (PKR)", ""))],
      ["other_income", validateNonNegativeNumber(form.other_income, "Other income")],
      ["zakat", validateNonNegativeNumber(form.zakat, "Zakat")],
      ["donations", validateNonNegativeNumber(form.donations, "Donations")],
      ["medical_allowance", validateNonNegativeNumber(form.medical_allowance, "Medical allowance")],
      ["age", validateAge(form.age)],
    ];
    return collectErrors(fields);
  }, [config, form]);

  const fieldError = (field) => (touched[field] || submitted ? errors[field] : undefined);

  const setField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: formatInputNumber(value) }));
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const setFlag = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const setSelect = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(true);

    if (Object.keys(errors).length > 0) {
      setError("Please fix the highlighted fields.");
      return;
    }

    const payload = {
      other_income: toApiNumber(form.other_income),
      zakat: toApiNumber(form.zakat),
      donations: toApiNumber(form.donations),
      medical_allowance: toApiNumber(form.medical_allowance),
      age: toApiNumber(form.age),
      is_teacher_or_researcher: form.is_teacher_or_researcher,
      is_pensioner: form.is_pensioner,
      tax_year: Number(form.tax_year),
    };
    payload[config.primaryField] = toApiNumber(form[config.primaryField]);

    setLoading(true);
    setError("");
    try {
      const data = await config.calculate(payload);
      setResult(data);
      if (onResult) onResult(data);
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
          <p className="subtle-label">Income tax</p>
          <h2 className="mt-1 text-xl font-semibold text-white">{config.title}</h2>
          <p className="mt-1 text-xs text-slate-500">{config.subtitle}</p>
        </div>

        <div className="space-y-6 p-5">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300/80">
              Income details
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field
                id={`${kind}-primary-income`}
                label={config.primaryLabel}
                value={form[config.primaryField]}
                onChange={(value) => setField(config.primaryField, value)}
                placeholder={config.primaryPlaceholder}
                prefix="PKR"
                error={fieldError(config.primaryField)}
              />
              <Field
                id={`${kind}-other-income`}
                label="Other Income (PKR)"
                value={form.other_income}
                onChange={(value) => setField("other_income", value)}
                placeholder="e.g., 0"
                prefix="PKR"
                error={fieldError("other_income")}
              />
              <SelectField
                id={`${kind}-tax-year`}
                label="Tax Year"
                value={form.tax_year}
                onChange={(value) => setSelect("tax_year", value)}
                options={TAX_YEAR_OPTIONS}
              />
              <Field
                id={`${kind}-age`}
                label="Age (years)"
                value={form.age}
                onChange={(value) => setField("age", value)}
                placeholder="e.g., 30"
                inputMode="numeric"
                error={fieldError("age")}
              />
            </div>
          </div>

          <div className="border-t border-slate-800/80 pt-5">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300/80">
              Deductions and relief
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <Field
                id={`${kind}-zakat`}
                label="Zakat (PKR)"
                value={form.zakat}
                onChange={(value) => setField("zakat", value)}
                placeholder="e.g., 0"
                prefix="PKR"
                error={fieldError("zakat")}
              />
              <Field
                id={`${kind}-donations`}
                label="Donations (PKR)"
                value={form.donations}
                onChange={(value) => setField("donations", value)}
                placeholder="e.g., 0"
                prefix="PKR"
                error={fieldError("donations")}
              />
              <Field
                id={`${kind}-medical`}
                label="Medical Allowance (PKR)"
                value={form.medical_allowance}
                onChange={(value) => setField("medical_allowance", value)}
                placeholder="e.g., 0"
                prefix="PKR"
                error={fieldError("medical_allowance")}
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <CheckboxField
                id={`${kind}-teacher`}
                label="Teacher / Researcher"
                description="25% rebate on tax before rebate."
                checked={form.is_teacher_or_researcher}
                onChange={(value) => setFlag("is_teacher_or_researcher", value)}
              />
              <CheckboxField
                id={`${kind}-pensioner`}
                label="Pensioner (age 70–74)"
                description={config.pensionerDescription}
                checked={form.is_pensioner}
                onChange={(value) => setFlag("is_pensioner", value)}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              Taxpayers aged 75 or above are fully exempt. {config.surchargeNote}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
            <Button type="submit" disabled={loading}>
              Calculate tax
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
          title={`${formatCurrency(result.final_tax)} final tax`}
          subtitle={`Effective rate ${formatPercentageValue(result.effective_rate, 2)} · Tax year ${result.tax_year}`}
          loading={loading}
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
          <SlabTable slabs={result.slab_breakdown} />
        </ResultCard>
      )}
    </div>
  );
}
