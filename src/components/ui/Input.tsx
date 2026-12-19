import type { InputHTMLAttributes, ReactNode } from "react"
import { forwardRef, useId } from "react"
import { cn } from "../../lib/cn"

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  hint?: string
  error?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, label, hint, error, leftIcon, rightIcon, id, ...props },
  ref,
) {
  const autoId = useId()
  const inputId = id ?? autoId
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
  return (
    <div className="flex w-full flex-col gap-2 text-sm font-semibold text-foreground">
      {label && (
        <label htmlFor={inputId} className="text-sm font-semibold text-foreground">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className={cn(
            "h-12 w-full rounded-input border-2 bg-surface px-4 text-sm text-foreground placeholder:text-muted",
            "transition-[border-color,box-shadow] duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
            "disabled:cursor-not-allowed disabled:opacity-50",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            error ? "border-error focus-visible:ring-error" : "border-border hover:border-primary/60",
            className,
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted">{rightIcon}</span>
        )}
      </div>
      {error ? (
        <span id={`${inputId}-error`} className="text-xs font-medium text-error">
          {error}
        </span>
      ) : hint ? (
        <span id={`${inputId}-hint`} className="text-xs font-medium text-muted">
          {hint}
        </span>
      ) : null}
    </div>
  )
})
