import { useState } from "react"
import type { Patient } from "@/types"
import { usePatients } from "@/hooks/usePatients"
import { patientsApi } from "@/lib/endpoints"
import { PatientList } from "@/components/patients/PatientList"
import { PatientFormModal } from "@/components/patients/PatientFormModal"
import { ConfirmDialog } from "@/components/common/ConfirmDialog"
import { useToastStore } from "@/store/toastStore"

export function DashboardPage() {
  const { patients, loading, refetch } = usePatients()
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Patient | null>(null)
  const [deleting, setDeleting] = useState<Patient | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const push = useToastStore((s) => s.push)

  async function handleDelete() {
    if (!deleting) return
    setDeleteLoading(true)
    try {
      await patientsApi.remove(deleting.id)
      push("success", "Patient deleted (DELETE, cascaded)")
      setDeleting(null)
      refetch()
    } catch {
      push("error", "Failed to delete patient")
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <h1 className="text-xl font-semibold text-ink">Patients</h1>
        <p className="text-sm text-muted">QS Regional Medical Center EMR — every action here calls the origin API live.</p>
      </div>

      <PatientList
        patients={patients}
        loading={loading}
        onNew={() => setCreating(true)}
        onEdit={setEditing}
        onDelete={setDeleting}
      />

      {creating && (
        <PatientFormModal
          title="New patient"
          submitLabel="Create patient"
          onSubmit={async (value) => {
            await patientsApi.create(value)
            push("success", "Patient created (POST)")
            refetch()
          }}
          onClose={() => setCreating(false)}
        />
      )}

      {editing && (
        <PatientFormModal
          title="Edit patient"
          submitLabel="Save (PUT)"
          initial={{
            mrn: editing.mrn,
            name: editing.name,
            dob: editing.dob,
            sex: editing.sex,
            allergies: editing.allergies,
            medications: editing.medications,
            notes: editing.notes,
          }}
          onSubmit={async (value) => {
            await patientsApi.put(editing.id, value)
            push("success", "Patient updated (PUT)")
            refetch()
          }}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete patient"
          message={`Delete ${deleting.name}? This cascades to all their encounters and notes.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
          loading={deleteLoading}
        />
      )}
    </div>
  )
}
