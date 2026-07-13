import { useState } from "react"
import { patientsApi } from "@/lib/endpoints"
import { useToastStore } from "@/store/toastStore"

export function PatientQuickEdit({ patientId, notes, onSaved }: { patientId: string; notes: string; onSaved: () => void }) {
  const [value, setValue] = useState(notes)
  const [saving, setSaving] = useState(false)
  const push = useToastStore((s) => s.push)

  async function handleBlur() {
    if (value === notes) return
    setSaving(true)
    try {
      await patientsApi.patch(patientId, { notes: value })
      push("success", "Notes saved via PATCH")
      onSaved()
    } catch {
      push("error", "Failed to save notes")
      setValue(notes)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <div className="mb-1 flex items-center gap-2">
        <span className="text-xs font-medium text-muted">Notes</span>
        <span className="rounded bg-method-patch/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-method-patch">
          autosaves via PATCH
        </span>
        {saving && <span className="text-[10px] text-muted">Saving…</span>}
      </div>
      <textarea
        className="input min-h-16"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleBlur}
      />
    </div>
  )
}
