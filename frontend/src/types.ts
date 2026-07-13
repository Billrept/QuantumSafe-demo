export type Patient = {
  id: string
  mrn: string
  name: string
  dob: string
  sex: string
  allergies: string[]
  medications: string[]
  notes: string
}

export type Encounter = {
  id: string
  patient_id: string
  date: string
  type: string
  chief_complaint: string
  provider: string
  status: string
}

export type Note = {
  id: string
  encounter_id: string
  author: string
  subjective: string
  assessment: string
  plan: string
  text: string
}

export type PatientChart = {
  patient: Patient
  encounters: Encounter[]
  notes: Note[]
}

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS"

export type LogEntry = {
  id: string
  method: HttpMethod
  url: string
  path: string
  status: number | null
  statusText: string
  ok: boolean
  durationMs: number
  startedAt: string
  requestHeaders: Record<string, string>
  requestBody: unknown
  responseHeaders: Record<string, string>
  responseBody: unknown
  error: string | null
}

export class ApiError extends Error {
  status: number
  body: unknown

  constructor(status: number, body: unknown, message: string) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.body = body
  }
}
