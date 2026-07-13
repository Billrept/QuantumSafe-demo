import { useEffect, useState } from "react"
import { getApiBaseUrl } from "@/lib/settings"
import { useRequestLogStore } from "@/store/requestLogStore"

export function ConnectionPill() {
  const [baseUrl, setBaseUrl] = useState(getApiBaseUrl())
  const lastEntry = useRequestLogStore((s) => s.entries[0])

  useEffect(() => {
    setBaseUrl(getApiBaseUrl())
  }, [lastEntry])

  const dotClass = !lastEntry ? "bg-warning-500" : lastEntry.ok ? "bg-success-600" : "bg-danger-500"

  return (
    <div className="hidden items-center gap-1.5 rounded-full border border-hairline bg-white px-3 py-1 text-xs text-muted sm:flex">
      <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
      <span className="font-mono">{baseUrl}</span>
    </div>
  )
}
