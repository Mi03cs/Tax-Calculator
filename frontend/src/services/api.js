// Single API client used by every React calculator.

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8000").replace(/\/$/, "");

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (error) {
    throw new Error("Cannot reach the tax API. Start the backend with uvicorn first.");
  }

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (Array.isArray(payload.errors) && payload.errors.length) {
      const details = payload.errors.map((item) => `${item.field}: ${item.message}`).join(" · ");
      throw new Error(`${payload.detail} ${details}`.trim());
    }
    throw new Error(payload.detail || `Request failed with status ${response.status}.`);
  }

  return payload;
}

function post(path, body) {
  return request(path, { method: "POST", body: JSON.stringify(body) });
}

export const api = {
  health: () => request("/api/health"),
  taxYears: () => request("/api/tax-years"),
  slabs: (taxYear) => request(`/api/slabs/${taxYear}`),
  calculateSalary: (payload) => post("/api/calculations/salary", payload),
  calculateBusiness: (payload) => post("/api/calculations/business", payload),
  calculateProperty: (payload) => post("/api/calculations/property", payload),
  calculateGst: (payload) => post("/api/calculations/gst", payload),
  calculateDirectTax: (payload) => post("/api/calculations/direct-tax", payload),
};

export default api;
