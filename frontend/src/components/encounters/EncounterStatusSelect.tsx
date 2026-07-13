import { useState } from "react"
import { encountersApi } from "@/lib/endpoints"
import { useToastStore } from "@/store/toastStore"

const STATUSES = ["open", "closed", "cancelled"]

export function EncounterStatusSelect({
  encounterId,
  status,
  onSaved,
}: {
  encounterId: string
  status: string
  onSaved: () => void
}) {
  const [saving, setSaving] = useState(false)
  const push = useToastStore((s) => s.push)

  async function handleChange(next: string) {
    if (next === status) return
    setSaving(true)
    try {
      await encountersApi.patch(encounterId, { status: next })
      push("success", `Status updated to "${next}" via PATCH`)
      onSaved()
    } catch {
      push("error", "Failed to update status")
    } finally {
      setSaving(false)
    }
  }

  return (
    <select
      className="rounded-md border border-hairline bg-white px-2 py-1 text-xs text-ink disabled:opacity-50"
      value={status}
      disabled={saving}
      onChange={(e) => handleChange(e.target.value)}
    >
      {[status, ...STATUSES.filter((s) => s !== status)].map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  )
}
