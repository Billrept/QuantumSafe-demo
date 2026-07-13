import { useState } from "react"
import { Trash2, Copy, Activity } from "lucide-react"
import { useRequestLogStore } from "@/store/requestLogStore"
import { RequestLogRow } from "@/components/diagnostics/RequestLogRow"
import { EmptyState } from "@/components/common/EmptyState"
import type { HttpMethod } from "@/types"

const METHODS: HttpMethod[] = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]

export function RequestLogTable() {
  const entries = useRequestLogStore((s) => s.entries)
  const clear = useRequestLogStore((s) => s.clear)
  const [filter, setFilter] = useState<HttpMethod | "ALL">("ALL")

  const filtered = filter === "ALL" ? entries : entries.filter((e) => e.method === filter)

  function copyAsJson() {
    navigator.clipboard.writeText(JSON.stringify(filtered, null, 2))
  }

  return (
    <div className="rounded-lg border border-hairline bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline p-3">
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setFilter("ALL")}
            className={`rounded px-2 py-1 text-[11px] font-medium cursor-pointer ${
              filter === "ALL" ? "bg-brand-500 text-white" : "bg-canvas text-muted hover:bg-hairline"
            }`}
          >
            All ({entries.length})
          </button>
          {METHODS.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setFilter(m)}
              className={`rounded px-2 py-1 font-mono text-[11px] font-medium cursor-pointer ${
                filter === m ? "bg-brand-500 text-white" : "bg-canvas text-muted hover:bg-hairline"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={copyAsJson}
            className="inline-flex items-center gap-1 rounded-md border border-hairline px-2 py-1 text-[11px] text-muted hover:bg-canvas cursor-pointer"
          >
            <Copy size={12} /> Copy JSON
          </button>
          <button
            type="button"
            onClick={clear}
            className="inline-flex items-center gap-1 rounded-md border border-hairline px-2 py-1 text-[11px] text-muted hover:bg-canvas cursor-pointer"
          >
            <Trash2 size={12} /> Clear
          </button>
        </div>
      </div>
      {filtered.length === 0 ? (
        <div className="p-4">
          <EmptyState icon={<Activity size={22} />} title="No requests logged yet" />
        </div>
      ) : (
        filtered.map((entry) => <RequestLogRow key={entry.id} entry={entry} />)
      )}
    </div>
  )
}
