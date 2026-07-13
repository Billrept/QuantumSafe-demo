import type { ReactNode } from "react"

export function EmptyState({ icon, title, description }: { icon: ReactNode; title: string; description?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-hairline bg-white py-10 text-center">
      <div className="text-muted">{icon}</div>
      <p className="text-sm font-medium text-ink">{title}</p>
      {description && <p className="text-xs text-muted">{description}</p>}
    </div>
  )
}
