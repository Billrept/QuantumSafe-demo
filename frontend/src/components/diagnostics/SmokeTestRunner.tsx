import { useState } from "react"
import { CheckCircle2, XCircle, PlayCircle } from "lucide-react"
import { Button } from "@/components/common/Button"
import { runSmokeTest, type SmokeTestStep } from "@/lib/smokeTest"
import { MethodBadge } from "@/components/diagnostics/MethodBadge"
import type { HttpMethod } from "@/types"

export function SmokeTestRunner() {
  const [results, setResults] = useState<SmokeTestStep[] | null>(null)
  const [running, setRunning] = useState(false)

  async function handleRun() {
    setRunning(true)
    setResults(null)
    const steps = await runSmokeTest()
    setResults(steps)
    setRunning(false)
  }

  const allPassed = results?.every((r) => r.pass)

  return (
    <div className="rounded-lg border border-hairline bg-white p-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-ink">Proxy smoke test</h2>
          <p className="text-xs text-muted">Reproduces the backend README's own pass/fail checklist against the current API base URL.</p>
        </div>
        <Button icon={<PlayCircle size={15} />} onClick={handleRun} disabled={running}>
          {running ? "Running…" : "Run full smoke test"}
        </Button>
      </div>

      {results && (
        <div className="mt-4 space-y-2">
          <p className={`text-sm font-medium ${allPassed ? "text-success-600" : "text-danger-600"}`}>
            {allPassed ? "All checks passed" : "One or more checks failed"}
          </p>
          <ul className="space-y-1.5">
            {results.map((r) => (
              <li key={r.name} className="flex items-start gap-2 rounded-md bg-canvas px-3 py-2 text-xs">
                {r.pass ? (
                  <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-success-600" />
                ) : (
                  <XCircle size={15} className="mt-0.5 shrink-0 text-danger-500" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <MethodBadge method={r.method as HttpMethod} />
                    <span className="font-medium text-ink">{r.name}</span>
                  </div>
                  <p className="mt-0.5 truncate text-muted">{r.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
