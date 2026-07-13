# QuantumSafe Demo — Minimal EMR

A small in-memory Electronic Medical Record (EMR) app built with FastAPI. Use it as an origin server behind a quantum-safe proxy to verify HTTP methods, headers, and payloads round-trip correctly.

All data is fake and marked `DEMO`. Nothing is persisted — restart clears state.

## Quick start

### Docker

```bash
docker compose up --build
```

Open http://localhost:8000

### Local (virtual env)

Requires Python 3.12+ (`python3.12` on macOS via Homebrew).

```bash
make venv
make run
```

## API

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | HTML home page |
| GET/POST | `/patients` | List / create patients |
| GET/PUT/PATCH/DELETE/HEAD | `/patients/{id}` | Patient chart (GET includes encounters + notes) |
| GET/POST | `/encounters` | List / create encounters (`?patient_id=` filter) |
| GET/PUT/PATCH/DELETE/HEAD | `/encounters/{id}` | Single encounter |
| GET/POST | `/notes` | List / create clinical notes (`?encounter_id=` filter) |
| GET/PUT/PATCH/DELETE/HEAD | `/notes/{id}` | Single note |
| OPTIONS | collection + item paths | Returns `Allow` header |

## Proxy smoke test

Replace `PROXY` with your quantum-safe proxy URL:

```bash
curl -s http://PROXY/ | grep EMR
curl -s http://PROXY/patients/p1
curl -s -X POST -H 'Content-Type: application/json' \
  -d '{"mrn":"MRN-1003","name":"Sam Lee","dob":"1992-07-01","sex":"M","allergies":[],"medications":[],"notes":"DEMO"}' \
  http://PROXY/patients
curl -si -X OPTIONS http://PROXY/encounters
```

Pass criteria: HTML/JSON content intact, CRUD reflected on GET, HEAD returns 200/404, OPTIONS includes `Allow`.
