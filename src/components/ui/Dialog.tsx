import type { ReactNode } from "react"
import { useEffect, useId, useRef } from "react"
import { X } from "@phosphor-icons/react"
import { cn } from "../../lib/cn"
import { Button } from "./Button"

export type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
  className?: string
}

export function Dialog({ open, onClose, title, description, children, footer, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const handleCancel = (e: Event) => {
      e.preventDefault()
      onClose()
    }
    dialog.addEventListener("cancel", handleCancel)
    return () => dialog.removeEventListener("cancel", handleCancel)
  }, [onClose])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={onClose}
      className={cn(
        "m-auto w-[min(92vw,36rem)] rounded-card border-2 border-border bg-surface p-0 text-foreground backdrop:bg-black/60",
        "open:animate-in open:fade-in",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b-2 border-border p-5">
        <div className="space-y-1">
          <h2 id={titleId} className="text-xl font-extrabold text-foreground">
            {title}
          </h2>
          {description && (
            <p id={descId} className="text-sm text-muted">
              {description}
            </p>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          aria-label="Cerrar"
          onClick={onClose}
          className="h-9 w-9 shrink-0 px-0"
        >
          <X size={18} weight="bold" />
        </Button>
      </div>
      <div className="p-5">{children}</div>
      {footer && <div className="flex items-center justify-end gap-3 border-t-2 border-border p-5">{footer}</div>}
    </dialog>
  )
}
