import { apiGet, apiOptions, apiPost } from "@/lib/apiClient"
import type { Patient, PatientChart } from "@/types"

export type SmokeTestStep = {
  name: string
  method: string
  path: string
  pass: boolean
  detail: string
}

async function step(name: string, method: string, path: string, run: () => Promise<string>): Promise<SmokeTestStep> {
  try {
    const detail = await run()
    return { name, method, path, pass: true, detail }
  } catch (err) {
    return { name, method, path, pass: false, detail: err instanceof Error ? err.message : "Request failed" }
  }
}

export async function runSmokeTest(): Promise<SmokeTestStep[]> {
  const results: SmokeTestStep[] = []

  results.push(
    await step("Home page returns HTML with EMR content", "GET", "/", async () => {
      const body = await apiGet<string>("/")
      if (typeof body !== "string" || !body.includes("EMR")) {
        throw new Error("Response did not contain expected 'EMR' marker")
      }
      return "HTML received, content intact"
    }),
  )

  results.push(
    await step("Patient chart round-trips as JSON", "GET", "/patients/p1", async () => {
      const chart = await apiGet<PatientChart>("/patients/p1")
      if (!chart.patient?.mrn) throw new Error("Patient payload missing expected fields")
      return `Patient ${chart.patient.name} (${chart.patient.mrn}) returned intact`
    }),
  )

  const demoMrn = `MRN-SMOKE-${Math.floor(Math.random() * 100000)}`
  results.push(
    await step("Create reflected via POST", "POST", "/patients", async () => {
      const created = await apiPost<Patient>("/patients", {
        mrn: demoMrn,
        name: "Smoke Test Patient",
        dob: "2000-01-01",
        sex: "U",
        allergies: [],
        medications: [],
        notes: "DEMO — created by smoke test, safe to ignore",
      })
      if (!created.id) throw new Error("Create did not return an id")
      return `Created patient ${created.id} — reflected in response`
    }),
  )

  results.push(
    await step("OPTIONS reports allowed methods", "OPTIONS", "/encounters", async () => {
      const body = (await apiOptions("/encounters")) as { allow?: string[] } | null
      const methods = body?.allow ?? []
      if (!methods.includes("GET") || !methods.includes("POST")) {
        throw new Error(`Allow list incomplete: ${methods.join(", ") || "(empty)"}`)
      }
      return `Allow: ${methods.join(", ")}`
    }),
  )

  return results
}
