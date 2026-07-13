import { X, Trash2, Activity } from "lucide-react"
import { useRequestLogStore } from "@/store/requestLogStore"
import { RequestLogRow } from "@/components/diagnostics/RequestLogRow"
import { EmptyState } from "@/components/common/EmptyState"

export function RequestLogDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const entries = useRequestLogStore((s) => s.entries)
  const clear = useRequestLogStore((s) => s.clear)

  if (!open) return null

  return (
    <div className="fixed inset-0 z-30 flex justify-end">
      <div className="flex-1 bg-ink/20" onClick={onClose} />
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-hairline px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold text-ink">Live request log</h2>
            <p className="text-[11px] text-muted">Every call this client makes, in order</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={clear}
              title="Clear log"
              className="rounded p-1.5 text-muted hover:bg-canvas cursor-pointer"
            >
              <Trash2 size={16} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close request log"
              className="rounded p-1.5 text-muted hover:bg-canvas cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {entries.length === 0 ? (
            <div className="p-4">
              <EmptyState icon={<Activity size={22} />} title="No requests yet" description="Interact with the app to see calls appear here." />
            </div>
          ) : (
            entries.map((entry) => <RequestLogRow key={entry.id} entry={entry} />)
          )}
        </div>
      </div>
    </div>
  )
}
