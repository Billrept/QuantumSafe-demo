import { CheckCircle2, XCircle } from "lucide-react"
import { useToastStore } from "@/store/toastStore"

export function ToastHost() {
  const toasts = useToastStore((s) => s.toasts)
  const dismiss = useToastStore((s) => s.dismiss)

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          onClick={() => dismiss(t.id)}
          className={`flex items-center gap-2 rounded-md px-3.5 py-2.5 text-sm shadow-lg cursor-pointer ${
            t.kind === "success" ? "bg-success-600 text-white" : "bg-danger-500 text-white"
          }`}
        >
          {t.kind === "success" ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          {t.message}
        </div>
      ))}
    </div>
  )
}
