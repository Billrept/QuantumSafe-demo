import { useState } from "react"
import { clearApiBaseUrl, getApiBaseUrl, getBaseUrlSource, getEnvDefaultBaseUrl, setApiBaseUrl } from "@/lib/settings"
import { apiGet } from "@/lib/apiClient"
import { Button } from "@/components/common/Button"
import { useToastStore } from "@/store/toastStore"
import { CheckCircle2, XCircle } from "lucide-react"

export function SettingsPage() {
  const [value, setValue] = useState(getApiBaseUrl())
  const [source, setSource] = useState(getBaseUrlSource())
  const [testResult, setTestResult] = useState<"idle" | "ok" | "fail">("idle")
  const [testing, setTesting] = useState(false)
  const push = useToastStore((s) => s.push)

  async function handleTest() {
    setTesting(true)
    setTestResult("idle")
    try {
      const original = getApiBaseUrl()
      setApiBaseUrl(value)
      try {
        await apiGet("/")
        setTestResult("ok")
      } finally {
        setApiBaseUrl(original)
      }
    } catch {
      setTestResult("fail")
    } finally {
      setTesting(false)
    }
  }

  function handleSave() {
    setApiBaseUrl(value)
    setSource("override")
    push("success", "API base URL saved. No rebuild needed — new requests use it immediately.")
  }

  function handleReset() {
    clearApiBaseUrl()
    setValue(getEnvDefaultBaseUrl())
    setSource("env-default")
    push("success", "Reset to the build's default API base URL.")
  }

  return (
    <div className="max-w-xl space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-ink">Settings</h1>
        <p className="text-sm text-muted">
          Point this client at the origin EMR directly, or repoint it at the forward proxy once it's available — no
          rebuild required.
        </p>
      </div>

      <div className="rounded-lg border border-hairline bg-white p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-muted">Current source:</span>
          <span
            className={`rounded px-2 py-0.5 font-medium ${
              source === "override" ? "bg-accent-100 text-accent-600" : "bg-canvas text-muted"
            }`}
          >
            {source === "override" ? "manual override (localStorage)" : "build default (env)"}
          </span>
        </div>

        <label className="block">
          <span className="mb-1 block text-xs font-medium text-muted">API base URL</span>
          <input className="input font-mono" value={value} onChange={(e) => setValue(e.target.value)} />
        </label>

        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={handleTest} disabled={testing || !value}>
            {testing ? "Testing…" : "Test connection"}
          </Button>
          <Button onClick={handleSave} disabled={!value}>
            Save
          </Button>
          <Button variant="ghost" onClick={handleReset}>
            Reset to default
          </Button>
          {testResult === "ok" && (
            <span className="inline-flex items-center gap-1 text-xs text-success-600">
              <CheckCircle2 size={14} /> Reachable
            </span>
          )}
          {testResult === "fail" && (
            <span className="inline-flex items-center gap-1 text-xs text-danger-500">
              <XCircle size={14} /> Unreachable
            </span>
          )}
        </div>

        <p className="text-[11px] text-muted">
          Build default: <span className="font-mono">{getEnvDefaultBaseUrl()}</span>
        </p>
      </div>
    </div>
  )
}
