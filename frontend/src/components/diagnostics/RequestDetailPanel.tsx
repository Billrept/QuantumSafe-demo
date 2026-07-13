import type { LogEntry } from "@/types"

function Block({ title, value }: { title: string; value: string }) {
  if (!value) return null
  return (
    <div>
      <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-muted">{title}</p>
      <pre className="max-h-40 overflow-auto rounded-md bg-canvas p-2 font-mono text-[11px] text-ink whitespace-pre-wrap break-all">
        {value}
      </pre>
    </div>
  )
}

function stringify(value: unknown): string {
  if (value === null || value === undefined) return ""
  if (typeof value === "string") return value
  try {
    return JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}

export function RequestDetailPanel({ entry }: { entry: LogEntry }) {
  return (
    <div className="space-y-3 border-t border-hairline bg-white p-3">
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-muted">
        <span>Started: {new Date(entry.startedAt).toLocaleTimeString()}</span>
        <span>Duration: {entry.durationMs.toFixed(0)} ms</span>
        <span className="col-span-2 break-all">URL: {entry.url}</span>
      </div>
      {entry.error && (
        <p className="rounded-md bg-danger-100 px-2 py-1.5 text-[11px] text-danger-600">Error: {entry.error}</p>
      )}
      <Block title="Request headers" value={stringify(entry.requestHeaders)} />
      <Block title="Request body" value={stringify(entry.requestBody)} />
      <Block title="Response headers" value={stringify(entry.responseHeaders)} />
      <Block title="Response body" value={stringify(entry.responseBody)} />
    </div>
  )
}
