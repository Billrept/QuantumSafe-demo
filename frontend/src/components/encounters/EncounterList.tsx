import { useState } from "react"
import { Pencil, Trash2, Plus, CalendarClock } from "lucide-react"
import type { Encounter, Note } from "@/types"
import { encountersApi } from "@/lib/endpoints"
import { Button } from "@/components/common/Button"
import { EmptyState } from "@/components/common/EmptyState"
import { ConfirmDialog } from "@/components/common/ConfirmDialog"
import { PingButton } from "@/components/diagnostics/PingButton"
import { AllowedMethodsButton } from "@/components/diagnostics/AllowedMethodsButton"
import { EncounterFormModal } from "@/components/encounters/EncounterFormModal"
import { EncounterStatusSelect } from "@/components/encounters/EncounterStatusSelect"
import { NoteList } from "@/components/notes/NoteList"
import { useToastStore } from "@/store/toastStore"

export function EncounterList({
  patientId,
  encounters,
  notes,
  onChanged,
}: {
  patientId: string
  encounters: Encounter[]
  notes: Note[]
  onChanged: () => void
}) {
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Encounter | null>(null)
  const [deleting, setDeleting] = useState<Encounter | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const push = useToastStore((s) => s.push)

  const notesForEncounter = (encounterId: string) => notes.filter((n) => n.encounter_id === encounterId)

  async function handleDelete() {
    if (!deleting) return
    setDeleteLoading(true)
    try {
      await encountersApi.remove(deleting.id)
      push("success", "Encounter deleted (DELETE)")
      setDeleting(null)
      onChanged()
    } catch {
      push("error", "Failed to delete encounter")
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-ink">Encounters</h2>
        <div className="flex items-center gap-2">
          <AllowedMethodsButton onCheck={() => encountersApi.allowedMethods()} />
          <Button size="sm" icon={<Plus size={13} />} onClick={() => setCreating(true)}>
            Add encounter
          </Button>
        </div>
      </div>

      {encounters.length === 0 ? (
        <EmptyState icon={<CalendarClock size={22} />} title="No encounters yet" />
      ) : (
        <ul className="space-y-3">
          {encounters.map((enc) => (
            <li key={enc.id} className="rounded-lg border border-hairline bg-white p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-ink">{enc.type}</span>
                    <EncounterStatusSelect encounterId={enc.id} status={enc.status} onSaved={onChanged} />
                  </div>
                  <p className="text-xs text-muted">
                    {enc.date} · {enc.provider}
                  </p>
                  <p className="mt-1 text-xs text-ink">{enc.chief_complaint}</p>
                </div>
                <div className="flex items-center gap-1">
                  <PingButton onPing={() => encountersApi.ping(enc.id)} />
                  <button
                    type="button"
                    onClick={() => setEditing(enc)}
                    className="rounded p-1.5 text-muted hover:bg-canvas cursor-pointer"
                    title="Edit (PUT)"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(enc)}
                    className="rounded p-1.5 text-danger-500 hover:bg-danger-100 cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <NoteList encounterId={enc.id} notes={notesForEncounter(enc.id)} onChanged={onChanged} />
            </li>
          ))}
        </ul>
      )}

      {creating && (
        <EncounterFormModal
          title="Add encounter"
          submitLabel="Create encounter"
          initial={{ patient_id: patientId, date: "", type: "office", chief_complaint: "", provider: "", status: "open" }}
          onSubmit={async (value) => {
            await encountersApi.create(value)
            push("success", "Encounter created (POST)")
            onChanged()
          }}
          onClose={() => setCreating(false)}
        />
      )}

      {editing && (
        <EncounterFormModal
          title="Edit encounter"
          submitLabel="Save (PUT)"
          initial={{
            patient_id: editing.patient_id,
            date: editing.date,
            type: editing.type,
            chief_complaint: editing.chief_complaint,
            provider: editing.provider,
            status: editing.status,
          }}
          onSubmit={async (value) => {
            await encountersApi.put(editing.id, value)
            push("success", "Encounter updated (PUT)")
            onChanged()
          }}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete encounter"
          message={`Delete the ${deleting.type} encounter from ${deleting.date}?`}
          warning={
            notesForEncounter(deleting.id).length > 0
              ? `This encounter has ${notesForEncounter(deleting.id).length} note(s). The backend does not cascade-delete notes for a standalone encounter delete — they will remain, orphaned.`
              : undefined
          }
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
          loading={deleteLoading}
        />
      )}
    </div>
  )
}
