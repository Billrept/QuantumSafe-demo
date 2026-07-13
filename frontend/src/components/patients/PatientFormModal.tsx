import { useState, type ReactNode } from "react"
import { Modal } from "@/components/common/Modal"
import { Button } from "@/components/common/Button"
import type { Patient } from "@/types"

type FormValue = Omit<Patient, "id">

type PatientFormModalProps = {
  title: string
  initial?: FormValue
  submitLabel: string
  onSubmit: (value: FormValue) => Promise<void>
  onClose: () => void
}

const empty: FormValue = {
  mrn: "",
  name: "",
  dob: "",
  sex: "",
  allergies: [],
  medications: [],
  notes: "",
}

export function PatientFormModal({ title, initial, submitLabel, onSubmit, onClose }: PatientFormModalProps) {
  const [form, setForm] = useState<FormValue>(initial ?? empty)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    setSaving(true)
    setError(null)
    try {
      await onSubmit(form)
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save patient")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Full name">
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </Field>
          <Field label="MRN">
            <input className="input" value={form.mrn} onChange={(e) => setForm({ ...form, mrn: e.target.value })} />
          </Field>
          <Field label="Date of birth">
            <input
              type="date"
              className="input"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
            />
          </Field>
          <Field label="Sex">
            <input className="input" value={form.sex} onChange={(e) => setForm({ ...form, sex: e.target.value })} />
          </Field>
        </div>
        <Field label="Allergies (comma separated)">
          <input
            className="input"
            value={form.allergies.join(", ")}
            onChange={(e) =>
              setForm({ ...form, allergies: e.target.value.split(",").map((v) => v.trim()).filter(Boolean) })
            }
          />
        </Field>
        <Field label="Medications (comma separated)">
          <input
            className="input"
            value={form.medications.join(", ")}
            onChange={(e) =>
              setForm({ ...form, medications: e.target.value.split(",").map((v) => v.trim()).filter(Boolean) })
            }
          />
        </Field>
        <Field label="Notes">
          <textarea
            className="input min-h-16"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </Field>
        {error && <p className="text-xs text-danger-500">{error}</p>}
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={saving || !form.name || !form.mrn}>
            {saving ? "Saving…" : submitLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-muted">{label}</span>
      {children}
    </label>
  )
}
