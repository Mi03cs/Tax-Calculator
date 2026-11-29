# API reference (public overview)

These endpoints are served by the private FastAPI service. This page documents them so the frontend can be understood without the source code.

Base URL during local development: `http://localhost:8000`
Prefix: `/api`
Interactive docs after you have access: `http://localhost:8000/docs`

| Method | Endpoint | What it does |
| --- | --- | --- |
| `GET` | `/api/health` | Reports that the service is running |
| `GET` | `/api/tax-years` | Lists supported years and their slab counts |
| `GET` | `/api/slabs/{tax_year}` | Returns the slab table for one year |
| `POST` | `/api/calculations/salary` | Salary income tax breakdown |
| `POST` | `/api/calculations/business` | Business income tax breakdown |
| `POST` | `/api/calculations/property` | Property tax breakdown |
| `POST` | `/api/calculations/gst` | GST breakdown |
| `POST` | `/api/calculations/direct-tax` | Total of labelled tax components |

## Example requests

Salary tax:

```json
{
  "annual_salary": 1500000,
  "other_income": 0,
  "zakat": 0,
  "donations": 0,
  "medical_allowance": 0,
  "age": 30,
  "is_teacher_or_researcher": false,
  "is_pensioner": false,
  "tax_year": 2025
}
```

GST:

```json
{
  "net_amount": 10000,
  "gst_rate": 0.18
}
```

Property tax:

```json
{
  "fmv": 30000000,
  "sale_price": 32000000,
  "purchase_price": 20000000
}
```

Direct tax:

```json
{
  "components": [
    { "label": "Income tax", "amount": 45000 },
    { "label": "Property tax", "amount": 12000 }
  ]
}
```

## Responses

A successful calculation returns the numbers used at each step: gross income, deductions, taxable income, slab-by-slab tax, rebate, surcharge, final tax, effective rate, and take-home amount. Property and GST return their own component totals.

Invalid requests return HTTP 422 with a short message and a list of field errors, for example:

```json
{
  "detail": "Please fix the highlighted fields.",
  "errors": [
    { "field": "age", "message": "age cannot be negative. Please enter zero or greater." }
  ]
}
```

Values that break business rules, such as an unsupported tax year, return HTTP 400 with a `detail` message.

## Browser access

The service sets CORS origins from the `ALLOWED_ORIGINS` setting. Local development allows `http://localhost:5173` and `http://127.0.0.1:5173`. The GitHub Pages site uses its own browser-side calculator and does not call this API.

The source for these endpoints is in the private repository. See [REQUEST_ACCESS.md](./REQUEST_ACCESS.md) to ask for it.
