import type { ReactNode, TextareaHTMLAttributes } from "react"
import { forwardRef, useId } from "react"
import { PaperPlaneRight } from "@phosphor-icons/react"
import { cn } from "../../lib/cn"
import { Button } from "./Button"

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string
  hint?: string
  error?: string
  onSend?: () => void
  sendLabel?: string
  sendDisabled?: boolean
  actionSlot?: ReactNode
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { className, label, hint, error, onSend, sendLabel = "Enviar", sendDisabled, actionSlot, id, ...props },
  ref,
) {
  const autoId = useId()
  const textareaId = id ?? autoId
  const describedBy = error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined
  return (
    <div className="flex w-full flex-col gap-2 text-sm font-semibold text-foreground">
      {label && (
        <label htmlFor={textareaId} className="text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className={cn(
            "min-h-28 w-full resize-y rounded-input border-2 bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted",
            "transition-[border-color,box-shadow] duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
            "disabled:cursor-not-allowed disabled:opacity-50",
            onSend ? "pr-14 pb-14" : "",
            error ? "border-error focus-visible:ring-error" : "border-border hover:border-primary/60",
            className,
          )}
          {...props}
        />
        {(onSend || actionSlot) && (
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            {actionSlot}
            {onSend && (
              <Button
                size="sm"
                variant="primary"
                aria-label={sendLabel}
                onClick={onSend}
                disabled={sendDisabled}
                className="h-9 px-3"
                rightIcon={<PaperPlaneRight size={16} weight="bold" />}
              >
                {sendLabel}
              </Button>
            )}
          </div>
        )}
      </div>
      {error ? (
        <span id={`${textareaId}-error`} className="text-xs font-medium text-error">
          {error}
        </span>
      ) : hint ? (
        <span id={`${textareaId}-hint`} className="text-xs font-medium text-muted">
          {hint}
        </span>
      ) : null}
    </div>
  )
})
