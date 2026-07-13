import { useState } from "react"
import { Modal } from "@/components/common/Modal"
import { Button } from "@/components/common/Button"
import type { Encounter } from "@/types"

type FormValue = Omit<Encounter, "id">

type EncounterFormModalProps = {
  title: string
  initial: FormValue
  submitLabel: string
  onSubmit: (value: FormValue) => Promise<void>
  onClose: () => void
}

export function EncounterFormModal({ title, initial, submitLabel, onSubmit, onClose }: EncounterFormModalProps) {
  const [form, setForm] = useState<FormValue>(initial)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit() {
    setSaving(true)
    setError(null)
    try {
      await onSubmit(form)
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save encounter")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal title={title} onClose={onClose}>
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted">Date</span>
            <input
              type="date"
              className="input"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted">Type</span>
            <input className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted">Provider</span>
            <input
              className="input"
              value={form.provider}
              onChange={(e) => setForm({ ...form, provider: e.target.value })}
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-muted">Status</span>
            <input
              className="input"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            />
          </label>
        </div>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Chief complaint</span>
          <textarea
            className="input min-h-16"
            value={form.chief_complaint}
            onChange={(e) => setForm({ ...form, chief_complaint: e.target.value })}
          />
        </label>
        {error && <p className="text-xs text-danger-500">{error}</p>}
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? "Saving…" : submitLabel}
          </Button>
        </div>
      </div>
    </Modal>
  )
}
