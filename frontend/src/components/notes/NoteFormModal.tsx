import { useState } from "react"
import { Modal } from "@/components/common/Modal"
import { Button } from "@/components/common/Button"
import type { Note } from "@/types"

type FormValue = Omit<Note, "id">

type NoteFormModalProps = {
  title: string
  initial: FormValue
  submitLabel: string
  onSubmit: (value: FormValue) => Promise<void>
  onClose: () => void
}

export function NoteFormModal({ title, initial, submitLabel, onSubmit, onClose }: NoteFormModalProps) {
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
      setError(err instanceof Error ? err.message : "Failed to save note")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal title={title} onClose={onClose} wide>
      <div className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Author</span>
          <input className="input" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Subjective</span>
          <textarea
            className="input min-h-14"
            value={form.subjective}
            onChange={(e) => setForm({ ...form, subjective: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Assessment</span>
          <textarea
            className="input min-h-14"
            value={form.assessment}
            onChange={(e) => setForm({ ...form, assessment: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Plan</span>
          <textarea
            className="input min-h-14"
            value={form.plan}
            onChange={(e) => setForm({ ...form, plan: e.target.value })}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">Note text</span>
          <textarea className="input min-h-14" value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} />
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
