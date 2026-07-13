import { useState } from "react"
import { Pencil, Trash2, Plus, FileText } from "lucide-react"
import type { Note } from "@/types"
import { notesApi } from "@/lib/endpoints"
import { Button } from "@/components/common/Button"
import { ConfirmDialog } from "@/components/common/ConfirmDialog"
import { PingButton } from "@/components/diagnostics/PingButton"
import { NoteFormModal } from "@/components/notes/NoteFormModal"
import { useToastStore } from "@/store/toastStore"

export function NoteList({ encounterId, notes, onChanged }: { encounterId: string; notes: Note[]; onChanged: () => void }) {
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Note | null>(null)
  const [deleting, setDeleting] = useState<Note | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)
  const push = useToastStore((s) => s.push)

  async function handleDelete() {
    if (!deleting) return
    setDeleteLoading(true)
    try {
      await notesApi.remove(deleting.id)
      push("success", "Note deleted (DELETE)")
      setDeleting(null)
      onChanged()
    } catch {
      push("error", "Failed to delete note")
    } finally {
      setDeleteLoading(false)
    }
  }

  return (
    <div className="mt-2 border-t border-hairline pt-2">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-muted">Notes</span>
        <Button size="sm" variant="ghost" icon={<Plus size={13} />} onClick={() => setCreating(true)}>
          Add note
        </Button>
      </div>

      {notes.length === 0 ? (
        <p className="flex items-center gap-1.5 text-xs text-muted">
          <FileText size={13} /> No notes for this encounter.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {notes.map((n) => (
            <li key={n.id} className="rounded-md border border-hairline bg-canvas/60 p-2.5 text-xs">
              <div className="mb-1 flex items-center justify-between">
                <span className="font-medium text-ink">{n.author}</span>
                <div className="flex items-center gap-1">
                  <PingButton onPing={() => notesApi.ping(n.id)} label="Ping" />
                  <button
                    type="button"
                    onClick={() => setEditing(n)}
                    className="rounded p-1 text-muted hover:bg-white cursor-pointer"
                    title="Edit (PUT)"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleting(n)}
                    className="rounded p-1 text-danger-500 hover:bg-white cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              <p className="text-muted">
                <span className="font-medium text-ink">S:</span> {n.subjective}
              </p>
              <p className="text-muted">
                <span className="font-medium text-ink">A:</span> {n.assessment}
              </p>
              <p className="text-muted">
                <span className="font-medium text-ink">P:</span> {n.plan}
              </p>
            </li>
          ))}
        </ul>
      )}

      {creating && (
        <NoteFormModal
          title="Add note"
          submitLabel="Create note"
          initial={{ encounter_id: encounterId, author: "", subjective: "", assessment: "", plan: "", text: "DEMO" }}
          onSubmit={async (value) => {
            await notesApi.create(value)
            push("success", "Note created (POST)")
            onChanged()
          }}
          onClose={() => setCreating(false)}
        />
      )}

      {editing && (
        <NoteFormModal
          title="Edit note"
          submitLabel="Save (PUT)"
          initial={{
            encounter_id: editing.encounter_id,
            author: editing.author,
            subjective: editing.subjective,
            assessment: editing.assessment,
            plan: editing.plan,
            text: editing.text,
          }}
          onSubmit={async (value) => {
            await notesApi.put(editing.id, value)
            push("success", "Note updated (PUT)")
            onChanged()
          }}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <ConfirmDialog
          title="Delete note"
          message={`Delete the note by ${deleting.author}? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
          loading={deleteLoading}
        />
      )}
    </div>
  )
}
