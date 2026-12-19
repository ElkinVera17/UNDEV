import type { ButtonHTMLAttributes, ReactNode } from "react"
import { forwardRef } from "react"
import { cn } from "../../lib/cn"

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger"
type ButtonSize = "sm" | "md" | "lg"

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white border-primary-dark hover:brightness-110 active:translate-y-1 active:border-b-0",
  secondary:
    "bg-secondary text-slate-950 border-secondary-dark hover:brightness-110 active:translate-y-1 active:border-b-0",
  outline:
    "bg-transparent text-foreground border-border hover:border-primary hover:text-primary active:translate-y-1 active:border-b-0",
  ghost:
    "bg-transparent text-foreground border-transparent hover:bg-elevated hover:border-border active:translate-y-1 active:border-b-0",
  danger:
    "bg-error text-white border-red-800 hover:brightness-110 active:translate-y-1 active:border-b-0",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-xs gap-2",
  md: "h-12 px-6 text-sm gap-2",
  lg: "h-14 px-8 text-base gap-3",
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant = "primary",
    size = "md",
    loading = false,
    leftIcon,
    rightIcon,
    disabled,
    children,
    type = "button",
    ...props
  },
  ref,
) {
  const isDisabled = disabled || loading
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-button border-2 border-b-4 font-extrabold uppercase tracking-wide",
        "transition-[transform,filter,background-color,border-color,color] duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        "motion-reduce:active:translate-y-0 motion-reduce:transition-none",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      ) : (
        leftIcon
      )}
      <span>{children}</span>
      {!loading && rightIcon}
    </button>
  )
})
