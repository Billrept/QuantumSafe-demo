function classesFor(status: number | null): string {
  if (status === null) return "bg-danger-100 text-danger-600"
  if (status >= 200 && status < 300) return "bg-success-100 text-success-600"
  if (status >= 300 && status < 400) return "bg-brand-100 text-brand-600"
  if (status >= 400 && status < 500) return "bg-warning-100 text-warning-500"
  return "bg-danger-100 text-danger-600"
}

export function StatusBadge({ status }: { status: number | null }) {
  return (
    <span className={`inline-flex w-[46px] shrink-0 justify-center rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${classesFor(status)}`}>
      {status ?? "ERR"}
    </span>
  )
}
