# Pakistan Tax Calculator — Web Rebuild

This folder is a full-stack browser version of the original JavaFX **Pakistan Tax Calculator**. It keeps the desktop app's tax engine intact and puts a modern React dashboard in front of it.

The original Java project in the repository root has **not** been changed. Everything in this rebuild is additive, so you can still build and run the desktop app exactly as before.

## Why this exists

The desktop app is dependable, but it asks users to install JavaFX and an executable. This version keeps that reliability while making the calculator reachable from a browser, a phone, or a tablet. The backend is a small Python API; the frontend is a Vite + React dashboard styled with Tailwind CSS.

Nothing about the calculations was reinvented. The slabs, rebates, exemptions, surcharges, validation rules, and report layout all came from reading the Java sources, FXML forms, CSS, and original `README.txt`.

## What is preserved

- **Tax years 2020–2026.** 2020–2022 share one slab table, 2023–2024 share one, and 2025–2026 share the Finance Act 2025 table.
- **Salary and business income tax.** Gross income, Zakat, donations, and medical allowance flow through the same marginal slab loop.
- **Age-based relief.** Age 75+ is fully exempt. A pensioner aged 70–74 is taxed only on other income in the salary flow, and only on business income in the business flow.
- **Teacher / researcher rebate.** 25% of the tax before rebate, applied after the age check.
- **Surcharges.** 9% for salary income and 10% for non-salaried income when taxable income is above PKR 10,000,000.
- **Property tax.** CVT at 2%, deemed rental income at 5% of FMV taxed at 20% above PKR 25M, CGT at 4.5% / 5% / 5.5%, and advance tax at 1.5% / 2% / 2.5%.
- **GST.** 18% standard, 10%, 5%, and 0%, with net-plus-tax and reverse-tax helpers in the service layer.
- **Direct tax estimator.** Labelled components with non-empty names and non-negative amounts.
- **Validation and formatting.** Numeric fields must be finite and zero or greater, age must be a non-negative whole number, money uses `PKR 1,234.56`, and rates use one decimal place.
- **Detailed breakdown.** Gross income, deductions, taxable income, per-slab tax, rebate, surcharge, final tax, effective rate, net take-home, and a downloadable text report.

One deliberate compatibility detail: the Java slabs use lower limits like `600_001`, and the calculators stop when income is `<= lower`. That means the taxed amount inside a slab is `min(income, upper) - lower`, which can be up to one rupee lower than a hand-written table. This rebuild keeps that behavior exactly. `fixedTax` is stored with each slab but is not added, just as in the original Java code.

## Tech stack and why

| Layer | Choice | Reason |
| --- | --- | --- |
| Backend | Python 3.10+ with FastAPI | Small, typed API with automatic OpenAPI docs and excellent validation errors. |
| Validation | Pydantic v2 | Strict request models reject strings and unknown fields instead of silently coercing them. |
| Tax engine | Plain Python module | Framework-free functions are easy to test and keep the Java rules readable. |
| Frontend | React 18 + Vite | Fast local development and a component model that fits the calculator tabs. |
| Styling | Tailwind CSS | Consistent dark finance dashboard without maintaining a large custom stylesheet. |
| Tests | pytest + FastAPI TestClient | Covers every slab, edge case, and HTTP validation path. |

The API and UI are separate so you can replace either one later without touching the tax rules.

## Folder structure

```text
tax-calculator/
├── backend/
│   ├── app/
│   │   ├── api/routes.py              # HTTP endpoints for every calculator
│   │   ├── core/config.py             # Environment-driven settings and CORS origins
│   │   ├── models/schemas.py          # Strict Pydantic requests and responses
│   │   ├── services/tax_calculator.py # Java-parity tax engine and report text
│   │   ├── tests/test_tax_calculator.py
│   │   └── main.py                    # FastAPI app, CORS, and error handlers
│   ├── requirements.txt
│   ├── pytest.ini
│   └── .env.example
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/                # Forms, sidebar, results, slab table, alerts
    │   ├── services/api.js            # Single fetch-based API client
    │   ├── utils/                     # Currency, validation, and report helpers
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

## Setup

You need Python 3.10 or newer and Node.js 20.19+ (or 22.12+).

### 1. Backend

From `tax-calculator/backend`:

```bash
python -m venv .venv
```

On Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

On macOS / Linux:

```bash
source .venv/bin/activate
```

Then install dependencies and start the API:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API is now at `http://localhost:8000`, interactive docs at `http://localhost:8000/docs`, and the health check at `http://localhost:8000/api/health`.

If you want to change settings, copy `.env.example` to `.env` and edit it. The frontend origin is already allowed by default.

### 2. Frontend

Open a second terminal in `tax-calculator/frontend`:

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. If the API runs somewhere else, copy `.env.example` to `.env` and set `VITE_API_BASE_URL`.

## Tests and verification

Run the backend suite from `tax-calculator/backend`:

```bash
python -m pytest -q
```

The suite checks every slab in every supported year, exact slab boundaries, exemptions, rebates, surcharges, deduction clamping, property rate bands, GST rates, direct-tax validation, report text, and API error handling.

Build the frontend from `tax-calculator/frontend`:

```bash
npm run build
```

You can preview the production build with:

```bash
npm run preview
```

## API at a glance

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/tax-years` | Supported years and slab counts |
| `GET` | `/api/slabs/{tax_year}` | Slab table for one year |
| `POST` | `/api/calculations/salary` | Salary tax breakdown |
| `POST` | `/api/calculations/business` | Business income tax breakdown |
| `POST` | `/api/calculations/property` | Property tax breakdown |
| `POST` | `/api/calculations/gst` | GST breakdown |
| `POST` | `/api/calculations/direct-tax` | Direct tax total |

Invalid requests return HTTP 422 with a `detail` message and field-level `errors`, so the UI can show the same clear guidance as the desktop alerts.

## A note on accuracy

This app reproduces the logic in the original project, including its documented quirks. It is useful for estimates and for matching the desktop tool exactly. For filing decisions, confirm figures against the latest FBR notifications and a qualified tax adviser.
