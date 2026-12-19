import { Fire, Sparkle } from "@phosphor-icons/react"
import { cn } from "../../lib/cn"
import { CircularProgress } from "./CircularProgress"

export type StatCardProps = {
  variant: "progress" | "streak"
  label: string
  value: number
  max?: number
  helper?: string
  className?: string
}

export function StatCard({ variant, label, value, max = 100, helper, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-card border-2 border-border bg-surface p-4",
        "transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary/60",
        className,
      )}
    >
      {variant === "progress" ? (
        <CircularProgress value={value} max={max} size={72} stroke={7} tone="primary" label={label} />
      ) : (
        <div className="flex size-18 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Fire size={36} weight="fill" aria-hidden="true" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">{label}</p>
        <p className="mt-1 flex items-baseline gap-2 text-2xl font-black text-foreground">
          {variant === "streak" ? (
            <>
              {value}
              <span className="text-sm font-bold text-muted">días</span>
            </>
          ) : (
            <>
              {Math.round((value / (max || 100)) * 100)}%
              <Sparkle size={18} weight="fill" className="text-primary" aria-hidden="true" />
            </>
          )}
        </p>
        {helper && <p className="mt-1 text-sm text-muted">{helper}</p>}
      </div>
    </div>
  )
}
