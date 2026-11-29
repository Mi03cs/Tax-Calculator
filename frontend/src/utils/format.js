// Formatting and parsing helpers shared by the React calculators.

const currencyFormatter = new Intl.NumberFormat("en-PK", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const integerFormatter = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 0,
});

export function formatCurrency(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "PKR 0.00";
  return `PKR ${currencyFormatter.format(number)}`;
}

export function formatCurrencyShort(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "PKR 0";
  if (Number.isInteger(number)) return `PKR ${integerFormatter.format(number)}`;
  return formatCurrency(number);
}

export function formatPercentage(rate, digits = 1) {
  const number = Number(rate);
  if (!Number.isFinite(number)) return "0.0%";
  return `${(number * 100).toFixed(digits)}%`;
}

export function formatPercentageValue(value, digits = 2) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "0.00%";
  return `${number.toFixed(digits)}%`;
}

export function formatNumber(value, digits = 2) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "0";
  return number.toLocaleString("en-PK", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

/**
 * Keep thousands separators while the user types without breaking decimals.
 * Negative signs stay visible so instant validation can report the problem.
 */
export function formatInputNumber(value) {
  if (value === "" || value === null || value === undefined) return "";

  const raw = String(value).replace(/,/g, "");
  const match = raw.match(/^(-?)(\d*)(?:\.(\d*))?$/);
  if (!match) return String(value).replace(/[^\d.\-]/g, "");

  const [, sign, integerPart, decimalPart] = match;
  const grouped = integerPart ? integerFormatter.format(Number(integerPart)) : "";
  return `${sign}${grouped}${decimalPart !== undefined ? `.${decimalPart}` : ""}`;
}

export function toApiNumber(value) {
  const cleaned = String(value ?? "").replace(/,/g, "").trim();
  if (cleaned === "") return Number.NaN;
  return Number(cleaned);
}
