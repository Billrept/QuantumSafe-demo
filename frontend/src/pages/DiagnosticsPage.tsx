import { useState } from "react"
import { apiGet } from "@/lib/apiClient"
import { patientsApi, encountersApi, notesApi } from "@/lib/endpoints"
import { PingButton } from "@/components/diagnostics/PingButton"
import { AllowedMethodsButton } from "@/components/diagnostics/AllowedMethodsButton"
import { SmokeTestRunner } from "@/components/diagnostics/SmokeTestRunner"
import { RequestLogTable } from "@/components/diagnostics/RequestLogTable"
import { Button } from "@/components/common/Button"

export function DiagnosticsPage() {
  const [homeHtml, setHomeHtml] = useState<string | null>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">Diagnostics</h1>
        <p className="text-sm text-muted">
          Ad-hoc checks for the HTTP verbs a CRUD UI wouldn't normally exercise, plus the full live request log — this is
          the page to watch when verifying the quantum-safe proxy round-trips traffic correctly.
        </p>
      </div>

      <div className="rounded-lg border border-hairline bg-white p-4">
        <h2 className="mb-3 text-sm font-semibold text-ink">Quick actions</h2>
        <div className="flex flex-wrap items-center gap-4">
          <div>
            <p className="mb-1 text-xs text-muted">Home page (HTML)</p>
            <Button size="sm" variant="secondary" onClick={async () => setHomeHtml(await apiGet<string>("/"))}>
              GET /
            </Button>
          </div>
          <div>
            <p className="mb-1 text-xs text-muted">Patients collection</p>
            <div className="flex gap-1.5">
              <PingButton onPing={() => patientsApi.ping("p1")} label="HEAD p1" />
              <AllowedMethodsButton onCheck={() => patientsApi.allowedMethods()} />
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs text-muted">Encounters collection</p>
            <div className="flex gap-1.5">
              <PingButton onPing={() => encountersApi.ping("e1")} label="HEAD e1" />
              <AllowedMethodsButton onCheck={() => encountersApi.allowedMethods()} />
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs text-muted">Notes collection</p>
            <div className="flex gap-1.5">
              <PingButton onPing={() => notesApi.ping("n1")} label="HEAD n1" />
              <AllowedMethodsButton onCheck={() => notesApi.allowedMethods()} />
            </div>
          </div>
        </div>
        {homeHtml && (
          <pre className="mt-3 max-h-40 overflow-auto rounded-md bg-canvas p-2 font-mono text-[11px] text-ink whitespace-pre-wrap">
            {homeHtml}
          </pre>
        )}
      </div>

      <SmokeTestRunner />

      <div>
        <h2 className="mb-2 text-sm font-semibold text-ink">Full request log</h2>
        <RequestLogTable />
      </div>
    </div>
  )
}
