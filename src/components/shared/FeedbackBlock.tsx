import { CheckCircle, Lightbulb, WarningCircle } from "@phosphor-icons/react"
import type { ReactNode } from "react"
import { cn } from "../../lib/cn"

type FeedbackKind = "understood" | "confused" | "improve"

export type FeedbackBlockProps = {
  kind: FeedbackKind
  title: string
  children: ReactNode
  className?: string
}

const config: Record<FeedbackKind, { icon: ReactNode; container: string; iconClass: string; label: string }> = {
  understood: {
    icon: <CheckCircle size={24} weight="fill" />,
    container: "border-success/40 bg-success/10",
    iconClass: "text-success",
    label: "Entendido",
  },
  confused: {
    icon: <WarningCircle size={24} weight="fill" />,
    container: "border-warning/40 bg-warning/10",
    iconClass: "text-warning",
    label: "Confundido",
  },
  improve: {
    icon: <Lightbulb size={24} weight="fill" />,
    container: "border-primary/40 bg-primary/10",
    iconClass: "text-primary",
    label: "A mejorar",
  },
}

export function FeedbackBlock({ kind, title, children, className }: FeedbackBlockProps) {
  const c = config[kind]
  return (
    <section
      className={cn("flex gap-4 rounded-card border-2 p-4", c.container, className)}
      aria-label={c.label}
    >
      <span className={cn("mt-0.5 shrink-0", c.iconClass)} aria-hidden="true">
        {c.icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-extrabold text-foreground">{title}</p>
        <div className="mt-1 text-sm text-muted">{children}</div>
      </div>
    </section>
  )
}
