import { useParams, useNavigate, Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { usePatientChart } from "@/hooks/usePatientChart"
import { patientsApi } from "@/lib/endpoints"
import { PingButton } from "@/components/diagnostics/PingButton"
import { AllowedMethodsButton } from "@/components/diagnostics/AllowedMethodsButton"
import { PatientQuickEdit } from "@/components/patients/PatientQuickEdit"
import { EncounterList } from "@/components/encounters/EncounterList"

export function PatientChartPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { chart, loading, error, refetch } = usePatientChart(id ?? "")

  if (loading) return <p className="text-sm text-muted">Loading chart…</p>
  if (error || !chart) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-danger-500">{error ?? "Patient not found"}</p>
        <Link to="/" className="text-sm text-brand-600 hover:underline">
          Back to patients
        </Link>
      </div>
    )
  }

  const { patient, encounters, notes } = chart

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink cursor-pointer"
      >
        <ArrowLeft size={15} /> Back to patients
      </button>

      <div className="rounded-lg border border-hairline bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold text-ink">{patient.name}</h1>
            <p className="text-xs text-muted">
              MRN {patient.mrn} · DOB {patient.dob} · {patient.sex}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <PingButton onPing={() => patientsApi.ping(patient.id)} />
            <AllowedMethodsButton onCheck={() => patientsApi.allowedMethods(patient.id)} />
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="mb-1 text-xs font-medium text-muted">Allergies</p>
            {patient.allergies.length === 0 ? (
              <p className="text-xs text-muted">None recorded</p>
            ) : (
              <div className="flex flex-wrap gap-1">
                {patient.allergies.map((a) => (
                  <span key={a} className="rounded bg-danger-100 px-2 py-0.5 text-xs text-danger-600">
                    {a}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-muted">Medications</p>
            {patient.medications.length === 0 ? (
              <p className="text-xs text-muted">None recorded</p>
            ) : (
              <div className="flex flex-wrap gap-1">
                {patient.medications.map((m) => (
                  <span key={m} className="rounded bg-accent-100 px-2 py-0.5 text-xs text-accent-600">
                    {m}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-3">
          <PatientQuickEdit patientId={patient.id} notes={patient.notes} onSaved={refetch} />
        </div>
      </div>

      <EncounterList patientId={patient.id} encounters={encounters} notes={notes} onChanged={refetch} />
    </div>
  )
}
