import { useState } from "react"
import { ChevronDown, ChevronRight } from "lucide-react"
import { MethodBadge } from "@/components/diagnostics/MethodBadge"
import { StatusBadge } from "@/components/diagnostics/StatusBadge"
import { RequestDetailPanel } from "@/components/diagnostics/RequestDetailPanel"
import type { LogEntry } from "@/types"

export function RequestLogRow({ entry }: { entry: LogEntry }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-hairline last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-canvas cursor-pointer"
      >
        {open ? <ChevronDown size={14} className="text-muted" /> : <ChevronRight size={14} className="text-muted" />}
        <MethodBadge method={entry.method} />
        <StatusBadge status={entry.status} />
        <span className="flex-1 truncate font-mono text-[11px] text-ink">{entry.path}</span>
        <span className="shrink-0 text-[11px] text-muted">{entry.durationMs.toFixed(0)} ms</span>
      </button>
      {open && <RequestDetailPanel entry={entry} />}
    </div>
  )
}
