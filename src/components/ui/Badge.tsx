import type { HTMLAttributes, ReactNode } from "react"
import { cn } from "../../lib/cn"

type BadgeTone = "primary" | "secondary" | "accent" | "success" | "warning" | "error" | "info" | "muted"

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone
  icon?: ReactNode
}

const toneStyles: Record<BadgeTone, string> = {
  primary: "bg-primary/15 text-primary border-primary/40",
  secondary: "bg-secondary/15 text-secondary border-secondary/40",
  accent: "bg-accent/15 text-accent border-accent/40",
  success: "bg-success/15 text-success border-success/40",
  warning: "bg-warning/15 text-warning border-warning/40",
  error: "bg-error/15 text-error border-error/40",
  info: "bg-info/15 text-info border-info/40",
  muted: "bg-elevated text-muted border-border",
}

export function Badge({ className, tone = "primary", icon, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-xs font-bold uppercase tracking-wide",
        toneStyles[tone],
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </span>
  )
}
