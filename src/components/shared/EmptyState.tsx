import type { ReactNode } from "react"
import { cn } from "../../lib/cn"
import { Button } from "../ui/Button"
import { Mascot } from "./Mascot"
import type { MascotExpression } from "../../types"

export type EmptyStateProps = {
  title: string
  description: string
  mascot?: ReactNode
  expression?: MascotExpression
  actionLabel?: string
  onAction?: () => void
  className?: string
}

export function EmptyState({
  title,
  description,
  mascot,
  expression = "thinking",
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <section
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-card border-2 border-dashed border-border bg-surface p-8 text-center",
        className,
      )}
    >
      {mascot ?? <Mascot expression={expression} size="lg" />}
      <div>
        <h2 className="text-xl font-extrabold text-foreground">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{description}</p>
      </div>
      {actionLabel && onAction && <Button onClick={onAction}>{actionLabel}</Button>}
    </section>
  )
}
