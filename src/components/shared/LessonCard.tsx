import { BookOpen, Clock } from "@phosphor-icons/react"
import type { ReactNode } from "react"
import { cn } from "../../lib/cn"
import { MODULE_COLORS, MODULE_LABELS } from "../../lib/constants"
import type { ModuleKey } from "../../types"
import { Badge } from "../ui/Badge"
import { ProgressBar } from "./ProgressBar"

export type LessonCardProps = {
  title: string
  description: string
  module: ModuleKey
  duration?: string
  progress?: number
  statusLabel?: string
  icon?: ReactNode
  onClick?: () => void
  className?: string
}

export function LessonCard({
  title,
  description,
  module,
  duration,
  progress,
  statusLabel,
  icon,
  onClick,
  className,
}: LessonCardProps) {
  const color = MODULE_COLORS[module]
  const Comp = onClick ? "button" : "div"
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "group flex w-full flex-col gap-4 rounded-card border-2 border-border bg-surface p-5 text-left",
        "transition-[transform,border-color,box-shadow] duration-150 hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-glow",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span
            className="flex size-11 shrink-0 items-center justify-center rounded-input border-2"
            style={{ color, borderColor: `color-mix(in srgb, ${color} 40%, transparent)`, backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)` }}
            aria-hidden="true"
          >
            {icon ?? <BookOpen size={22} weight="fill" />}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color }}>
              {MODULE_LABELS[module]}
            </p>
            <h3 className="mt-1 text-lg font-extrabold text-foreground">{title}</h3>
          </div>
        </div>
        {statusLabel && <Badge tone="muted">{statusLabel}</Badge>}
      </div>
      <p className="text-sm text-muted line-clamp-2">{description}</p>
      <div className="mt-auto flex items-center justify-between gap-4">
        {typeof progress === "number" ? (
          <ProgressBar value={progress} showValue className="max-w-48" tone={module === "english" ? "warning" : "primary"} />
        ) : (
          <span />
        )}
        {duration && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
            <Clock size={14} weight="bold" aria-hidden="true" />
            {duration}
          </span>
        )}
      </div>
    </Comp>
  )
}
