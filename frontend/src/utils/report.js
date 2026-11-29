// Text report export matching the original Java BreakdownController layout.

import { formatCurrency, formatPercentageValue } from "./format";

function javaStyleDate(date) {
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  const hours = date.getHours();
  const twelveHour = String(hours % 12 || 12).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const meridiem = hours >= 12 ? "PM" : "AM";
  return `${String(date.getDate()).padStart(2, "0")} ${months[date.getMonth()]} ${date.getFullYear()}, ${twelveHour}:${minutes} ${meridiem}`;
}

export function buildTaxReport(result, date = new Date()) {
  const lines = [
    "========================================",
    "       PAKISTAN TAX CALCULATOR",
    "       Detailed Tax Breakdown",
    "========================================",
    `Date: ${javaStyleDate(date)}`,
    "",
    `Gross Income:        ${formatCurrency(result.gross_income)}`,
    `Total Deductions:    ${formatCurrency(result.total_deductions)}`,
    `Taxable Income:      ${formatCurrency(result.taxable_income)}`,
    "",
    "--- Tax Computation ---",
  ];

  Object.entries(result.slab_wise_tax || {}).forEach(([label, amount]) => {
    lines.push(`${label} : ${formatCurrency(amount)}`);
  });

  lines.push(
    "",
    `Tax Before Rebate:   ${formatCurrency(result.total_tax_before_rebate)}`,
    `Rebate:              ${formatCurrency(result.rebate_amount)}`,
    `Surcharge:           ${formatCurrency(result.surcharge_amount)}`,
    "----------------------------------------",
    `FINAL TAX:           ${formatCurrency(result.final_tax)}`,
    "",
    `Effective Rate:      ${formatPercentageValue(result.effective_rate, 2)}`,
    "========================================",
    "",
  );

  return lines.join("\n");
}

export function downloadTaxReport(result) {
  if (!result) return;

  const now = new Date();
  const timestamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("") + "_" + [
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0"),
  ].join("");

  const blob = new Blob([buildTaxReport(result, now)], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Tax_Report_${timestamp}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
