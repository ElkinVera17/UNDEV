import { cn } from "../../lib/cn"

export type ProgressBarProps = {
  value: number
  max?: number
  label?: string
  showValue?: boolean
  tone?: "primary" | "secondary" | "success" | "warning"
  className?: string
}

const toneStyles = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
}

export function ProgressBar({ value, max = 100, label, showValue = false, tone = "primary", className }: ProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max
  const pct = Math.max(0, Math.min(100, (value / safeMax) * 100))
  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between gap-4 text-xs font-bold uppercase tracking-wide text-muted">
          <span>{label ?? "Progreso"}</span>
          {showValue && <span className="text-foreground">{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label ?? "Progreso"}
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-3 w-full overflow-hidden rounded-pill border border-border bg-elevated"
      >
        <div
          className={cn("h-full rounded-pill transition-[width] duration-300 ease-out", toneStyles[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
