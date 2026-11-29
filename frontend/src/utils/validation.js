// Client-side validation mirroring the Java ValidationUtil rules.

import { toApiNumber } from "./format";

export function validateNonNegativeNumber(value, label = "Value") {
  const cleaned = String(value ?? "").trim();
  if (cleaned === "") return { valid: false, message: `${label} is required.` };

  const number = toApiNumber(cleaned);
  if (!Number.isFinite(number)) return { valid: false, message: `${label} must be a valid number.` };
  if (number < 0) return { valid: false, message: `${label} cannot be negative.` };
  return { valid: true, message: "" };
}

export function validateAge(value) {
  const result = validateNonNegativeNumber(value, "Age");
  if (!result.valid) return result;
  const number = toApiNumber(value);
  if (!Number.isInteger(number)) return { valid: false, message: "Age must be a whole number." };
  return { valid: true, message: "" };
}

export function validateLabel(value) {
  if (!String(value ?? "").trim()) {
    return { valid: false, message: "Enter a tax type name." };
  }
  return { valid: true, message: "" };
}

export function collectErrors(entries) {
  return entries.reduce((errors, [field, result]) => {
    if (!result.valid) errors[field] = result.message;
    return errors;
  }, {});
}
