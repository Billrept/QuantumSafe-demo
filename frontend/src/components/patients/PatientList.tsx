import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Pencil, Trash2, Search, Plus, Users } from "lucide-react"
import type { Patient } from "@/types"
import { Button } from "@/components/common/Button"
import { EmptyState } from "@/components/common/EmptyState"
import { PingButton } from "@/components/diagnostics/PingButton"
import { AllowedMethodsButton } from "@/components/diagnostics/AllowedMethodsButton"
import { patientsApi } from "@/lib/endpoints"

type PatientListProps = {
  patients: Patient[]
  loading: boolean
  onNew: () => void
  onEdit: (patient: Patient) => void
  onDelete: (patient: Patient) => void
}

export function PatientList({ patients, loading, onNew, onEdit, onDelete }: PatientListProps) {
  const [query, setQuery] = useState("")
  const navigate = useNavigate()

  const filtered = patients.filter((p) => {
    const q = query.toLowerCase()
    return p.name.toLowerCase().includes(q) || p.mrn.toLowerCase().includes(q)
  })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div className="relative w-72">
          <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="input pl-8"
            placeholder="Search by name or MRN…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <AllowedMethodsButton onCheck={() => patientsApi.allowedMethods()} />
          <Button icon={<Plus size={15} />} onClick={onNew}>
            New patient
          </Button>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-muted">Loading patients…</p>
      ) : filtered.length === 0 ? (
        <EmptyState icon={<Users size={22} />} title="No patients found" description="Try a different search or add a new patient." />
      ) : (
        <div className="overflow-hidden rounded-lg border border-hairline bg-white">
          <table className="w-full text-sm">
            <thead className="bg-canvas text-left text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-2.5 font-medium">Patient</th>
                <th className="px-4 py-2.5 font-medium">MRN</th>
                <th className="px-4 py-2.5 font-medium">DOB</th>
                <th className="px-4 py-2.5 font-medium">Sex</th>
                <th className="px-4 py-2.5 font-medium">Diagnostics</th>
                <th className="px-4 py-2.5 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-t border-hairline hover:bg-canvas/60">
                  <td className="px-4 py-2.5">
                    <button
                      type="button"
                      onClick={() => navigate(`/patients/${p.id}`)}
                      className="font-medium text-brand-600 hover:underline cursor-pointer"
                    >
                      {p.name}
                    </button>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-muted">{p.mrn}</td>
                  <td className="px-4 py-2.5 text-muted">{p.dob}</td>
                  <td className="px-4 py-2.5 text-muted">{p.sex}</td>
                  <td className="px-4 py-2.5">
                    <PingButton onPing={() => patientsApi.ping(p.id)} />
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="flex justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => onEdit(p)}
                        className="rounded p-1.5 text-muted hover:bg-canvas cursor-pointer"
                        title="Edit (PUT)"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(p)}
                        className="rounded p-1.5 text-danger-500 hover:bg-danger-100 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
