import { useState } from "react"
import { Outlet } from "react-router-dom"
import { NavBar } from "@/components/layout/NavBar"
import { RequestLogDrawer } from "@/components/layout/RequestLogDrawer"
import { ToastHost } from "@/components/common/ToastHost"

export function AppShell() {
  const [logOpen, setLogOpen] = useState(false)

  return (
    <div className="min-h-screen bg-canvas">
      <NavBar onToggleLog={() => setLogOpen((o) => !o)} />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <RequestLogDrawer open={logOpen} onClose={() => setLogOpen(false)} />
      <ToastHost />
    </div>
  )
}
