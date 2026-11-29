<div align="center">

<img src="./assets/banner.png" alt="Project Banner" width="100%" />

# Tax-Calculator

Pakistan tax calculations in the browser, with an open frontend and a protected backend.

If you find this project helpful, please consider giving this repository a Star before cloning!

[![Live Website](https://img.shields.io/badge/Live-Interactive%20Website-059669?style=for-the-badge&logo=githubpages&logoColor=white)](https://mi03cs.github.io/Tax-Calculator/)
[![Backend Access](https://img.shields.io/badge/Backend-Request%20Access-B45309?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mudassariftikhar710@gmail.com?subject=Backend%20Access%20Request%20-%20Tax-Calculator)
[![Releases](https://img.shields.io/badge/Releases-v1.0.0-2563EB?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Mi03cs/Tax-Calculator/releases)

</div>

## What this project is

Tax-Calculator is the browser version of a JavaFX Pakistan Tax Calculator. The original tax rules are kept, and a React dashboard sits in front of them. You can estimate salary tax, business income tax, property tax, GST, and a direct tax total.

The project uses two repositories:

| Repository | Visibility | Contents |
| --- | --- | --- |
| [Tax-Calculator](https://github.com/Mi03cs/Tax-Calculator) | Public | React frontend, documentation, the interactive site, and a short backend architecture showcase. |
| Tax-Calculator-backend | Private | FastAPI source, tax engine, tests, and server settings. |

## The interactive website

The [live site](https://mi03cs.github.io/Tax-Calculator/) is a single page built from `index.html` in this repository. It gives you four things:

- **Overview** — renders this README in the browser.
- **Live Calculator** — runs the tax rules locally without calling an API.
- **Frontend Explorer** — browses every public file, shows source with line numbers and syntax highlighting, and copies code to the clipboard.
- **Backend (Protected)** — shows the private folder layout and API overview, then opens an access request form when you click a locked file.

The file explorer reads the repository through the GitHub API. If that request is rate limited, it falls back to a file list embedded in `index.html`, so the buttons keep working.

## Frontend and backend

The frontend is open source. You can clone it, change it, and use the live site without asking anyone.

The backend is private. Its folder layout and endpoints are described here so you can understand the app, but the Python source is not public. Access is by email only: you send a request, and the email address you use on GitHub is added as a collaborator to the private repository. Nobody can view or clone it before that invitation.

The public `backend/` folder contains three documents and no source code:

- [backend/README.md](./backend/README.md) — architecture overview
- [backend/API.md](./backend/API.md) — endpoint reference
- [backend/REQUEST_ACCESS.md](./backend/REQUEST_ACCESS.md) — access request guide

The original rebuild notes are kept in [docs/PROJECT_NOTES.md](./docs/PROJECT_NOTES.md).

## Request backend access

1. Send an email to **mudassariftikhar710@gmail.com** with the subject `Backend Access Request - Tax-Calculator`. You can use the [prepared email link](mailto:mudassariftikhar710@gmail.com?subject=Backend%20Access%20Request%20-%20Tax-Calculator).
2. Include your **GitHub username** and the **email address connected to your GitHub account**. That exact address receives the invitation.
3. Add a short note about what you want to do with the API.
4. The request is reviewed and that address is added as a collaborator to `Tax-Calculator-backend`.
5. GitHub emails an invitation. Accept it, then clone the private repository with your GitHub account.

If your GitHub email is different from the address you send from, include both. You can also open the request form directly on the [live site](https://mi03cs.github.io/Tax-Calculator/) and use **Send Access Request via Email** or **Copy Request Details**.

## Repository layout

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

### Requirements

- Node.js 20.19 or newer, or 22.12 or newer
- npm
- Git
- Python 3.10 or newer, only if you will also run the API after getting access

### Run the frontend locally

```bash
git clone https://github.com/Mi03cs/Tax-Calculator.git
cd Tax-Calculator/frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The React app calls the API at `http://localhost:8000` by default. Without backend access you can still browse the interface and use the calculator on the project website, which runs in the browser and does not need the API.

To check the production build:

```bash
npm run build
npm run preview
```

### Change the API address

Copy `frontend/.env.example` to `frontend/.env` in your local clone and set `VITE_API_BASE_URL` if your API runs somewhere other than port 8000. The `.env` file is ignored by Git and will not be uploaded.

## Tests

For the frontend, `npm run build` checks that the React app compiles.

The private backend repository includes a pytest suite. Run `python -m pytest -q` from the backend folder after access is granted.

## A note on accuracy

This tool follows the rules of the original desktop app, including its known quirks. It is useful for estimates and for matching that tool. For a filing decision, check the latest FBR notices or speak to a tax adviser.
