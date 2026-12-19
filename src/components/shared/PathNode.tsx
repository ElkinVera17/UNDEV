import { Check, Lock, Play, Trophy } from "@phosphor-icons/react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "../../lib/cn"

export type PathNodeStatus = "completed" | "current" | "locked" | "project"

export type PathNodeProps = {
  title: string
  description?: string
  status: PathNodeStatus
  index?: number
  onClick?: () => void
  className?: string
}

const statusStyles: Record<PathNodeStatus, string> = {
  completed: "border-success/50 bg-success/10 text-success",
  current: "border-primary bg-primary/15 text-primary shadow-glow",
  locked: "border-border bg-elevated text-muted opacity-70",
  project: "border-accent/60 bg-accent/10 text-accent",
}

export function PathNode({ title, description, status, index, onClick, className }: PathNodeProps) {
  const reduce = useReducedMotion()
  const locked = status === "locked"
  const Comp = onClick ? "button" : "div"
  const pulse = status === "current" && !reduce

  const icon =
    status === "completed" ? <Check size={22} weight="bold" /> :
    status === "locked" ? <Lock size={20} weight="fill" /> :
    status === "project" ? <Trophy size={22} weight="fill" /> :
    <Play size={20} weight="fill" />

  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={locked ? undefined : onClick}
      disabled={locked && onClick ? true : undefined}
      aria-label={`${title}${locked ? " (bloqueado)" : ""}`}
      className={cn(
        "group flex w-full items-center gap-4 rounded-card border-2 border-border bg-surface p-4 text-left",
        "transition-[transform,border-color] duration-150",
        !locked && "hover:-translate-y-0.5 hover:border-primary/60",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        locked && "cursor-not-allowed",
        className,
      )}
    >
      <div className="relative flex shrink-0">
        {pulse && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-primary/30"
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <span
          className={cn(
            "relative flex size-12 items-center justify-center rounded-full border-2 font-extrabold",
            statusStyles[status],
          )}
        >
          {index != null && status === "current" ? <span className="text-sm">{index}</span> : icon}
        </span>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide text-muted">
          {status === "completed" ? "Completado" : status === "current" ? "En curso" : status === "project" ? "Proyecto" : "Bloqueado"}
        </p>
        <h3 className="mt-0.5 text-base font-extrabold text-foreground">{title}</h3>
        {description && <p className="mt-1 text-sm text-muted line-clamp-2">{description}</p>}
      </div>
    </Comp>
  )
}
