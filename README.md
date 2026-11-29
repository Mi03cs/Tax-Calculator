<div align="center">

<img src="./assets/banner.png" alt="Project Banner" width="100%" />

# Tax-Calculator

Pakistan tax calculations in the browser, with an open frontend and a protected backend.

If you find this project helpful, please consider giving this repository a Star before cloning!

[![Live Website](https://img.shields.io/badge/Live-Interactive%20Website-0F766E?style=for-the-badge&logo=githubpages&logoColor=white)](https://Mi03cs.github.io/Tax-Calculator/)
[![Backend Access](https://img.shields.io/badge/Backend-Request%20Access-B8862F?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mudassariftikhar710@gmail.com?subject=Backend%20Access%20Request%20-%20Tax-Calculator)
[![Releases](https://img.shields.io/badge/Releases-v1.0.0-1D4ED8?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Mi03cs/Tax-Calculator/releases)

</div>

## What this project is

This is the browser version of a JavaFX Pakistan Tax Calculator. It keeps the original tax rules and puts a React dashboard in front of them. You can calculate salary tax, business income tax, property tax, GST, and a direct tax estimate.

The project is split into two repositories on purpose:

| Repository | Visibility | What it holds |
| --- | --- | --- |
| [Tax-Calculator](https://github.com/Mi03cs/Tax-Calculator) | Public | This repository. The React frontend, this documentation, the interactive website, and a short backend architecture showcase. |
| Tax-Calculator-backend | Private | The real FastAPI source code, tax engine, tests, and server settings. |

## The frontend and the backend

The frontend is open source. You can read it, clone it, change it, and use the [live website](https://Mi03cs.github.io/Tax-Calculator/) without asking anyone.

The backend is different. It is in a private repository called `Tax-Calculator-backend`. Its folder layout and API endpoints are described here so you can understand how the app fits together, but the actual Python source is not public. Access is given by email only: you send a request, and I add the email address you use on GitHub as a collaborator to that private repository. Nobody can view or clone it before that invitation.

The `backend/` folder in this repository holds three documents and no source code:

- [backend/README.md](./backend/README.md) — architecture overview
- [backend/API.md](./backend/API.md) — endpoint reference
- [backend/REQUEST_ACCESS.md](./backend/REQUEST_ACCESS.md) — how to ask for the code

The original project notes are kept in [docs/PROJECT_NOTES.md](./docs/PROJECT_NOTES.md).

## How to request backend access

1. Send an email to **mudassariftikhar710@gmail.com** with the subject `Backend Access Request - Tax-Calculator`. You can use this [prepared email link](mailto:mudassariftikhar710@gmail.com?subject=Backend%20Access%20Request%20-%20Tax-Calculator).
2. In the email, write your **GitHub username** and the **email address connected to your GitHub account**. I invite that exact address, so it must match.
3. Add one or two lines about what you want to do with the API. This helps me check the request quickly.
4. I review the request and add your GitHub email as a collaborator to `Tax-Calculator-backend`.
5. GitHub emails you an invitation. Accept it, then you can clone the private repository with your GitHub account.

If you use a different email for GitHub than the one you wrote from, include both. Without the right address, the invitation cannot be sent.

## What is in this repository

```text
Tax-Calculator/
├── assets/banner.png            Social preview banner
├── backend/                     Architecture docs only, no Python source
│   ├── README.md
│   ├── API.md
│   └── REQUEST_ACCESS.md
├── docs/PROJECT_NOTES.md        Notes from the original rebuild
├── frontend/                    React + Vite application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── utils/
│   ├── index.html
│   └── package.json
├── index.html                   Interactive GitHub Pages site
└── README.md                    This file
```

## Getting started

### What you need

- Node.js 20.19 or newer, or 22.12 or newer
- npm
- Git
- Python 3.10 or newer, only if you also plan to run the API after getting access

### Run the frontend locally

```bash
git clone https://github.com/Mi03cs/Tax-Calculator.git
cd Tax-Calculator/frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

The React app talks to the API at `http://localhost:8000` by default. Without backend access you can still browse the interface and use the live calculator on the [project website](https://Mi03cs.github.io/Tax-Calculator/), which runs in the browser and does not need the API.

To check the production build:

```bash
npm run build
npm run preview
```

### Change the API address

Copy `frontend/.env.example` to `frontend/.env` in your local clone and set `VITE_API_BASE_URL` if your API runs somewhere other than port 8000. The `.env` file is ignored by Git and will not be uploaded.

## Tests

Frontend: `npm run build` checks that the React app compiles.

Backend: the private repository includes a pytest suite. The command is `python -m pytest -q` from the backend folder, once you have access.

## A note on accuracy

This tool follows the rules of the original desktop app, including its known quirks. It is useful for estimates and for matching that tool. For a filing decision, check the latest FBR notices or speak to a tax adviser.
