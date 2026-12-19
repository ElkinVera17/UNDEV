import { cn } from "../../lib/cn"

export type CircularProgressProps = {
  value: number
  max?: number
  size?: number
  stroke?: number
  label?: string
  tone?: "primary" | "secondary" | "success" | "warning"
  className?: string
}

const toneStyles = {
  primary: "text-primary",
  secondary: "text-secondary",
  success: "text-success",
  warning: "text-warning",
}

export function CircularProgress({
  value,
  max = 100,
  size = 96,
  stroke = 8,
  label,
  tone = "primary",
  className,
}: CircularProgressProps) {
  const safeMax = max <= 0 ? 100 : max
  const pct = Math.max(0, Math.min(100, (value / safeMax) * 100))
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      role="img"
      aria-label={label ?? `Progreso ${Math.round(pct)} por ciento`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          className="fill-none stroke-border"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={stroke}
          strokeLinecap="round"
          className={cn("fill-none stroke-current transition-[stroke-dashoffset] duration-300 ease-out", toneStyles[tone])}
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      <span className="absolute text-sm font-extrabold text-foreground">{Math.round(pct)}%</span>
    </div>
  )
}
