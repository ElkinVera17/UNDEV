import { ChatCircleDots, CheckCircle, Clock } from "@phosphor-icons/react"
import { cn } from "../../lib/cn"
import { HELP_STATUS_LABELS, HELP_STATUS_TONE, MODULE_COLORS, MODULE_LABELS } from "../../lib/constants"
import type { HelpRequest } from "../../types"
import { Avatar } from "../ui/Avatar"
import { Badge } from "../ui/Badge"

export type HelpRequestCardProps = HelpRequest & {
  showTimeline?: boolean
  onClick?: () => void
  className?: string
}

const timelineSteps = [
  { key: "sent", label: "Enviada" },
  { key: "notified", label: "Creador notificado" },
  { key: "answered", label: "Respondida" },
] as const

function stepState(status: HelpRequest["status"], step: (typeof timelineSteps)[number]["key"]) {
  if (step === "sent") return "done"
  if (step === "notified") return status === "pending" ? "current" : "done"
  return status === "answered" ? "done" : status === "in_progress" ? "current" : "todo"
}

export function HelpRequestCard({
  title,
  author,
  status,
  createdAt,
  module,
  replies,
  showTimeline = false,
  onClick,
  className,
}: HelpRequestCardProps) {
  const color = MODULE_COLORS[module]
  const Comp = onClick ? "button" : "article"
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "group flex w-full flex-col gap-4 rounded-card border-2 border-border bg-surface p-5 text-left",
        "transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary/60",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color }}>
            {MODULE_LABELS[module]}
          </p>
          <h3 className="mt-1 text-base font-extrabold text-foreground">{title}</h3>
        </div>
        <Badge tone={HELP_STATUS_TONE[status]}>{HELP_STATUS_LABELS[status]}</Badge>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted">
        <span className="inline-flex items-center gap-2">
          <Avatar name={author} size="sm" />
          <span className="text-foreground">{author}</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock size={14} weight="bold" aria-hidden="true" />
          {createdAt}
        </span>
        {typeof replies === "number" && (
          <span className="inline-flex items-center gap-1.5">
            <ChatCircleDots size={14} weight="bold" aria-hidden="true" />
            {replies} respuestas
          </span>
        )}
      </div>

      {showTimeline && (
        <ol className="flex flex-wrap items-center gap-2 border-t-2 border-border pt-4" aria-label="Estado de la solicitud">
          {timelineSteps.map((step, index) => {
            const state = stepState(status, step.key)
            return (
              <li key={step.key} className="flex items-center gap-2 text-xs font-semibold">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-pill border px-2.5 py-1",
                    state === "done" && "border-success/40 bg-success/10 text-success",
                    state === "current" && "border-info/40 bg-info/10 text-info",
                    state === "todo" && "border-border bg-elevated text-muted",
                  )}
                >
                  <CheckCircle size={14} weight={state === "done" ? "fill" : "bold"} aria-hidden="true" />
                  {step.label}
                </span>
                {index < timelineSteps.length - 1 && <span className="text-muted" aria-hidden="true">→</span>}
              </li>
            )
          })}
        </ol>
      )}
    </Comp>
  )
}
