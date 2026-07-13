import { Modal } from "@/components/common/Modal"
import { Button } from "@/components/common/Button"

type ConfirmDialogProps = {
  title: string
  message: string
  warning?: string
  confirmLabel?: string
  onConfirm: () => void
  onCancel: () => void
  loading?: boolean
}

export function ConfirmDialog({
  title,
  message,
  warning,
  confirmLabel = "Delete",
  onConfirm,
  onCancel,
  loading,
}: ConfirmDialogProps) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="text-sm text-ink">{message}</p>
      {warning && (
        <p className="mt-3 rounded-md bg-warning-100 px-3 py-2 text-xs text-warning-500">{warning}</p>
      )}
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={loading}>
          {loading ? "Working…" : confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
