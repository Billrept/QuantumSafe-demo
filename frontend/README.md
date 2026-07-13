# QS Clinic — Client Portal

Hospital-themed React client for the [QuantumSafe-demo](../README.md) EMR. This is the **Client** box in the
architecture diagram: Client → Forward Proxy → Internet → Reverse Proxy → Legacy App. It talks directly to the
EMR API today, and is built to be repointed at the forward proxy later with zero rebuild.

The whole point of this demo is proving that a quantum-safe proxy round-trips every HTTP verb, header, and payload
correctly — so the app deliberately makes **every** request visible: a live request-log drawer on every page, a
full-page log with filtering on the Diagnostics tab, and explicit HEAD/OPTIONS diagnostic actions alongside normal
CRUD so the less-common verbs get exercised too, not just GET/POST.

## Quick start

```bash
npm install
npm run dev
```

Opens on http://localhost:5173. By default it talks to `http://localhost:8000` (the EMR backend running via
`make run` in the repo root — see the [backend CORS note](#backend-cors) below).

To override the default at build/dev time, copy `.env.example` to `.env` and set `VITE_API_BASE_URL`.

## Pointing at the forward proxy later

Go to **Settings** in the app and enter the proxy's URL, then **Save**. This writes to `localStorage` and takes
effect immediately for all subsequent requests — no rebuild, no redeploy. **Reset to default** reverts to the
build-time `VITE_API_BASE_URL` (or `http://localhost:8000` if unset).

## Pages

- **Patients** (`/`) — list/search patients, create (POST), edit (PUT), delete (DELETE, cascades), HEAD-ping and
  OPTIONS-check each patient.
- **Patient chart** (`/patients/:id`) — full chart (encounters + notes) in one GET. Full-edit forms use PUT
  (whole-object replace); a couple of fields (patient notes, encounter status) autosave via PATCH so the PUT/PATCH
  distinction is visible in the UI, not just in code.
- **Diagnostics** (`/diagnostics`) — quick HEAD/OPTIONS checks per resource, a raw `GET /` HTML fetch, a one-click
  "smoke test" that reproduces the backend README's own proxy smoke test, and the full filterable request log.
- **Settings** (`/settings`) — view/change/test the API base URL.

## Backend CORS

The FastAPI backend needs `CORSMiddleware` (already added in `main.py`) to accept cross-origin requests from the
Vite dev server. It defaults to allowing `http://localhost:5173` and `http://127.0.0.1:5173`; override with the
`ALLOWED_ORIGINS` env var (comma-separated) if you serve the frontend elsewhere or need to allow the forward
proxy's origin.

One easy-to-miss detail: the `OPTIONS` endpoints return an `Allow` response header, but browsers hide
non-safelisted response headers from JS `fetch()` unless the server explicitly exposes them. The CORS config sets
`expose_headers=["Allow"]` for this reason — if the "Allowed methods" diagnostic ever shows methods only from the
JSON body (not the header), that's the setting to check first.

## Backend python3.12 note

The repo root `Makefile` pins `PYTHON ?= python3.12`. If that's not installed locally, run
`make venv PYTHON=python3` instead (or create the venv manually) — `make run` itself doesn't depend on the
Python version pin once the venv exists.
