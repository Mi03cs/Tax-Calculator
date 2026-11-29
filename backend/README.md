# Backend architecture (public overview)

This folder is a showcase only. It describes how the backend works and how to ask for its code. There is no Python source code in this public repository.

The real source lives in the private repository `Tax-Calculator-backend`. It is available only to people whose GitHub email has been added as a collaborator.

## The shape of the backend

The API is a small FastAPI service. It has no database. Each request goes through three layers:

```text
HTTP request
   │
   ▼
app/api/routes.py        reads the endpoint and passes values on
   │
   ▼
app/models/schemas.py    checks the request with Pydantic
   │
   ▼
app/services/tax_calculator.py   applies the tax rules and builds the breakdown
   │
   ▼
JSON response
```

### Files in the private repository

| Path | Job |
| --- | --- |
| `app/main.py` | Creates the FastAPI app, sets up CORS, and formats errors |
| `app/api/routes.py` | Defines the eight endpoints |
| `app/core/config.py` | Reads settings from environment variables |
| `app/models/schemas.py` | Defines strict request and response shapes |
| `app/services/tax_calculator.py` | Holds the tax slabs and formulas |
| `app/tests/test_tax_calculator.py` | Checks slabs, edge cases, and responses |
| `requirements.txt` | Python packages |
| `pytest.ini` | Test settings |
| `.env.example` | Settings template |

## The tax rules it covers

- Tax years 2020 to 2026, grouped into three slab tables
- Salary and business income tax
- Age relief: full exemption at 75 and over, special handling for pensioners aged 70 to 74
- A 25 percent rebate for teachers and researchers
- A surcharge above PKR 10,000,000
- Property tax: capital value tax, deemed rental income, capital gains tax, and advance tax
- GST at 18, 10, 5, and 0 percent
- A direct tax estimator made of labelled parts

The calculator stops at the same slab boundaries as the original Java app, so results match it, including its one-rupee edge case.

## Running it locally

Once you have been invited to the private repository:

```bash
cd Tax-Calculator-backend
python -m venv .venv
```

On Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

On macOS or Linux:

```bash
source .venv/bin/activate
```

Then:

```bash
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API is at `http://localhost:8000`, docs at `http://localhost:8000/docs`.

## Want the source?

Follow [REQUEST_ACCESS.md](./REQUEST_ACCESS.md). You send an email, I add your GitHub email as a collaborator, and you get the private repository URL.
