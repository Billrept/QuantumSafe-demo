import { useState } from "react"
import { ListChecks } from "lucide-react"
import { useRequestLogStore } from "@/store/requestLogStore"

type Result = { methods: string[]; fromHeader: boolean } | null

export function AllowedMethodsButton({ onCheck }: { onCheck: () => Promise<unknown> }) {
  const [result, setResult] = useState<Result>(null)
  const [loading, setLoading] = useState(false)

  async function handleClick() {
    setLoading(true)
    try {
      const body = await onCheck()
      const entry = useRequestLogStore.getState().entries[0]
      const headerValue = entry?.responseHeaders?.allow
      if (headerValue) {
        setResult({ methods: headerValue.split(",").map((m) => m.trim()), fromHeader: true })
      } else {
        const bodyAllow = (body as { allow?: string[] } | null)?.allow
        setResult({ methods: bodyAllow ?? [], fromHeader: false })
      }
    } catch {
      setResult({ methods: [], fromHeader: false })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="inline-flex flex-col gap-1">
      <button
        type="button"
        onClick={handleClick}
        title="OPTIONS request — list HTTP methods this endpoint allows"
        className="inline-flex items-center gap-1 rounded-md border border-hairline bg-white px-2 py-1 text-[11px] font-medium text-muted hover:bg-canvas cursor-pointer"
      >
        <ListChecks size={12} />
        {loading ? "Checking…" : "Allowed methods"}
      </button>
      {result && (
        <div className="flex flex-wrap gap-1">
          {result.methods.map((m) => (
            <span key={m} className="rounded bg-brand-50 px-1.5 py-0.5 font-mono text-[10px] text-brand-600">
              {m}
            </span>
          ))}
          {!result.fromHeader && result.methods.length > 0 && (
            <span className="text-[10px] text-muted">(from JSON body — Allow header not exposed via CORS)</span>
          )}
        </div>
      )}
    </div>
  )
}
