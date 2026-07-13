import { useState } from "react"
import { Activity } from "lucide-react"

export function PingButton({ onPing, label = "Ping" }: { onPing: () => Promise<unknown>; label?: string }) {
  const [status, setStatus] = useState<"idle" | "ok" | "fail">("idle")

  async function handleClick() {
    setStatus("idle")
    try {
      await onPing()
      setStatus("ok")
    } catch {
      setStatus("fail")
    }
    setTimeout(() => setStatus("idle"), 2000)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      title="HEAD request — check the resource exists without fetching its body"
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium cursor-pointer ${
        status === "ok"
          ? "border-success-600 bg-success-100 text-success-600"
          : status === "fail"
            ? "border-danger-500 bg-danger-100 text-danger-600"
            : "border-hairline bg-white text-muted hover:bg-canvas"
      }`}
    >
      <Activity size={12} />
      {status === "ok" ? "200 OK" : status === "fail" ? "Not found" : label}
    </button>
  )
}
