import { NavLink } from "react-router-dom"
import { HeartPulse, ShieldCheck, Activity } from "lucide-react"
import { ConnectionPill } from "@/components/layout/ConnectionPill"
import { useRequestLogStore } from "@/store/requestLogStore"

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive ? "bg-brand-50 text-brand-600" : "text-muted hover:bg-canvas hover:text-ink"
  }`

export function NavBar({ onToggleLog }: { onToggleLog: () => void }) {
  const count = useRequestLogStore((s) => s.entries.length)

  return (
    <header className="sticky top-0 z-20 border-b border-hairline bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-500 text-white">
            <HeartPulse size={18} />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-ink">QS Regional Medical Center</p>
            <p className="text-[10px] text-muted">Client Portal — quantum-safe demo</p>
          </div>
        </div>

        <nav className="ml-2 flex items-center gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Patients
          </NavLink>
          <NavLink to="/diagnostics" className={navLinkClass}>
            Diagnostics
          </NavLink>
          <NavLink to="/settings" className={navLinkClass}>
            Settings
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden items-center gap-1 rounded-full bg-accent-100 px-2.5 py-1 text-[11px] font-medium text-accent-600 md:inline-flex">
            <ShieldCheck size={13} />
            Post-Quantum TLS Ready
          </span>
          <ConnectionPill />
          <button
            type="button"
            onClick={onToggleLog}
            className="relative inline-flex items-center gap-1.5 rounded-md border border-hairline bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-canvas cursor-pointer"
          >
            <Activity size={15} />
            Log
            {count > 0 && (
              <span className="ml-0.5 rounded-full bg-brand-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
