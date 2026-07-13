import { apiDelete, apiGet, apiHead, apiOptions, apiPatch, apiPost, apiPut } from "@/lib/apiClient"
import type { Encounter, Note, Patient, PatientChart } from "@/types"

export const patientsApi = {
  list: () => apiGet<Patient[]>("/patients"),
  create: (body: Omit<Patient, "id">) => apiPost<Patient>("/patients", body),
  chart: (id: string) => apiGet<PatientChart>(`/patients/${id}`),
  put: (id: string, body: Omit<Patient, "id">) => apiPut<Patient>(`/patients/${id}`, body),
  patch: (id: string, body: Partial<Patient>) => apiPatch<Patient>(`/patients/${id}`, body),
  remove: (id: string) => apiDelete<{ patient: Patient; encounters: Encounter[]; notes: Note[] }>(`/patients/${id}`),
  ping: (id: string) => apiHead(`/patients/${id}`),
  allowedMethods: (id?: string) => apiOptions(id ? `/patients/${id}` : "/patients"),
}

export const encountersApi = {
  list: (patientId?: string) => apiGet<Encounter[]>("/encounters", { patient_id: patientId }),
  create: (body: Omit<Encounter, "id">) => apiPost<Encounter>("/encounters", body),
  get: (id: string) => apiGet<Encounter>(`/encounters/${id}`),
  put: (id: string, body: Omit<Encounter, "id">) => apiPut<Encounter>(`/encounters/${id}`, body),
  patch: (id: string, body: Partial<Encounter>) => apiPatch<Encounter>(`/encounters/${id}`, body),
  remove: (id: string) => apiDelete<Encounter>(`/encounters/${id}`),
  ping: (id: string) => apiHead(`/encounters/${id}`),
  allowedMethods: (id?: string) => apiOptions(id ? `/encounters/${id}` : "/encounters"),
}

export const notesApi = {
  list: (encounterId?: string) => apiGet<Note[]>("/notes", { encounter_id: encounterId }),
  create: (body: Omit<Note, "id">) => apiPost<Note>("/notes", body),
  get: (id: string) => apiGet<Note>(`/notes/${id}`),
  put: (id: string, body: Omit<Note, "id">) => apiPut<Note>(`/notes/${id}`, body),
  patch: (id: string, body: Partial<Note>) => apiPatch<Note>(`/notes/${id}`, body),
  remove: (id: string) => apiDelete<Note>(`/notes/${id}`),
  ping: (id: string) => apiHead(`/notes/${id}`),
  allowedMethods: (id?: string) => apiOptions(id ? `/notes/${id}` : "/notes"),
}
