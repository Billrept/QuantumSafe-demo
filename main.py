import os

from fastapi import FastAPI, HTTPException, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, JSONResponse

app = FastAPI(title="QS Clinic EMR Demo")

allowed_origins = [
    o.strip()
    for o in os.environ.get(
        "ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
    ).split(",")
    if o.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["Allow"],
)

patients = {
    "p1": {
        "id": "p1",
        "mrn": "MRN-1001",
        "name": "Alex Rivera",
        "dob": "1988-03-14",
        "sex": "F",
        "allergies": ["penicillin"],
        "medications": ["lisinopril 10mg"],
        "notes": "DEMO",
    },
    "p2": {
        "id": "p2",
        "mrn": "MRN-1002",
        "name": "Jordan Chen",
        "dob": "1975-11-02",
        "sex": "M",
        "allergies": [],
        "medications": ["metformin 500mg"],
        "notes": "DEMO",
    },
}

encounters = {
    "e1": {
        "id": "e1",
        "patient_id": "p1",
        "date": "2026-01-10",
        "type": "office",
        "chief_complaint": "annual checkup",
        "provider": "Dr. Kim",
        "status": "closed",
    },
    "e2": {
        "id": "e2",
        "patient_id": "p2",
        "date": "2026-02-15",
        "type": "telehealth",
        "chief_complaint": "diabetes follow-up",
        "provider": "Dr. Patel",
        "status": "closed",
    },
}

notes = {
    "n1": {
        "id": "n1",
        "encounter_id": "e1",
        "author": "Dr. Kim",
        "subjective": "Feeling well",
        "assessment": "Healthy adult",
        "plan": "Return in 1 year",
        "text": "DEMO note",
    },
    "n2": {
        "id": "n2",
        "encounter_id": "e2",
        "author": "Dr. Patel",
        "subjective": "Blood sugar stable",
        "assessment": "Type 2 DM controlled",
        "plan": "Continue metformin",
        "text": "DEMO note",
    },
}

_next_patient = 3
_next_encounter = 3
_next_note = 3

ALLOW = "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS"


def get_or_404(store, item_id):
    item = store.get(item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Not found")
    return item


def apply_update(item, body):
    for key, value in body.items():
        if key != "id":
            item[key] = value
    return item


def patient_chart(patient_id):
    patient = get_or_404(patients, patient_id)
    patient_encounters = [e for e in encounters.values() if e["patient_id"] == patient_id]
    encounter_ids = {e["id"] for e in patient_encounters}
    patient_notes = [n for n in notes.values() if n["encounter_id"] in encounter_ids]
    return {"patient": patient, "encounters": patient_encounters, "notes": patient_notes}


def delete_patient_cascade(patient_id):
    patient = get_or_404(patients, patient_id)
    encounter_ids = [e["id"] for e in encounters.values() if e["patient_id"] == patient_id]
    deleted_notes = [notes.pop(nid) for nid in list(notes) if notes[nid]["encounter_id"] in encounter_ids]
    deleted_encounters = [encounters.pop(eid) for eid in encounter_ids]
    patients.pop(patient_id)
    return {"patient": patient, "encounters": deleted_encounters, "notes": deleted_notes}


@app.get("/", response_class=HTMLResponse)
def home():
    rows = "".join(
        f'<li><a href="/patients/{p["id"]}">{p["name"]}</a> ({p["mrn"]})</li>'
        for p in patients.values()
    )
    return f"""<!doctype html>
<html><head><title>QS Clinic EMR</title></head>
<body>
<h1>QS Clinic EMR (DEMO)</h1>
<p>Fake data for quantum-safe proxy testing.</p>
<ul>{rows}</ul>
</body></html>"""


@app.get("/patients")
def list_patients():
    return list(patients.values())


@app.post("/patients", status_code=201)
async def create_patient(request: Request):
    global _next_patient
    body = await request.json()
    pid = f"p{_next_patient}"
    _next_patient += 1
    patient = {"id": pid, **body}
    patients[pid] = patient
    return patient


@app.api_route("/patients/{patient_id}", methods=["GET", "PUT", "PATCH", "DELETE", "HEAD"])
async def patient_item(patient_id: str, request: Request):
    if request.method == "HEAD":
        if patient_id not in patients:
            raise HTTPException(status_code=404)
        return Response(status_code=200)

    if request.method == "GET":
        return patient_chart(patient_id)

    if request.method == "DELETE":
        return delete_patient_cascade(patient_id)

    body = await request.json()
    patient = get_or_404(patients, patient_id)
    if request.method == "PUT":
        patients[patient_id] = {"id": patient_id, **body}
        return patients[patient_id]
    return apply_update(patient, body)


@app.options("/patients")
@app.options("/patients/{patient_id}")
def options_patients(patient_id=None):
    return JSONResponse({"allow": ALLOW.split(", ")}, headers={"Allow": ALLOW})


@app.get("/encounters")
def list_encounters(patient_id=None):
    items = list(encounters.values())
    if patient_id:
        items = [e for e in items if e["patient_id"] == patient_id]
    return items


@app.post("/encounters", status_code=201)
async def create_encounter(request: Request):
    global _next_encounter
    body = await request.json()
    if body.get("patient_id") not in patients:
        raise HTTPException(status_code=400, detail="patient_id required and must exist")
    eid = f"e{_next_encounter}"
    _next_encounter += 1
    encounter = {"id": eid, **body}
    encounters[eid] = encounter
    return encounter


@app.api_route("/encounters/{encounter_id}", methods=["GET", "PUT", "PATCH", "DELETE", "HEAD"])
async def encounter_item(encounter_id: str, request: Request):
    if request.method == "HEAD":
        if encounter_id not in encounters:
            raise HTTPException(status_code=404)
        return Response(status_code=200)

    if request.method == "GET":
        return get_or_404(encounters, encounter_id)

    if request.method == "DELETE":
        return encounters.pop(encounter_id)

    body = await request.json()
    encounter = get_or_404(encounters, encounter_id)
    if request.method == "PUT":
        encounters[encounter_id] = {"id": encounter_id, **body}
        return encounters[encounter_id]
    return apply_update(encounter, body)


@app.options("/encounters")
@app.options("/encounters/{encounter_id}")
def options_encounters(encounter_id=None):
    return JSONResponse({"allow": ALLOW.split(", ")}, headers={"Allow": ALLOW})


@app.get("/notes")
def list_notes(encounter_id=None):
    items = list(notes.values())
    if encounter_id:
        items = [n for n in items if n["encounter_id"] == encounter_id]
    return items


@app.post("/notes", status_code=201)
async def create_note(request: Request):
    global _next_note
    body = await request.json()
    if body.get("encounter_id") not in encounters:
        raise HTTPException(status_code=400, detail="encounter_id required and must exist")
    nid = f"n{_next_note}"
    _next_note += 1
    note = {"id": nid, **body}
    notes[nid] = note
    return note


@app.api_route("/notes/{note_id}", methods=["GET", "PUT", "PATCH", "DELETE", "HEAD"])
async def note_item(note_id: str, request: Request):
    if request.method == "HEAD":
        if note_id not in notes:
            raise HTTPException(status_code=404)
        return Response(status_code=200)

    if request.method == "GET":
        return get_or_404(notes, note_id)

    if request.method == "DELETE":
        return notes.pop(note_id)

    body = await request.json()
    note = get_or_404(notes, note_id)
    if request.method == "PUT":
        notes[note_id] = {"id": note_id, **body}
        return notes[note_id]
    return apply_update(note, body)


@app.options("/notes")
@app.options("/notes/{note_id}")
def options_notes(note_id=None):
    return JSONResponse({"allow": ALLOW.split(", ")}, headers={"Allow": ALLOW})
