import type { ReactNode } from "react"
import { cn } from "../../lib/cn"
import { MODULE_LABELS } from "../../lib/constants"
import type { ModuleKey } from "../../types"

export type PageHeaderProps = {
  eyebrow?: string
  title: string
  description?: string
  module?: ModuleKey
  icon?: ReactNode
  actions?: ReactNode
  className?: string
}

export function PageHeader({ eyebrow, title, description, module, icon, actions, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="flex items-start gap-4">
        {icon && (
          <span aria-hidden="true" className="mt-1 hidden shrink-0 rounded-card border-2 border-primary/40 bg-primary/10 p-3 text-primary sm:block">
            {icon}
          </span>
        )}
        <div>
          {(eyebrow || module) && (
            <p className="text-xs font-extrabold uppercase tracking-widest text-secondary">
              {eyebrow ?? MODULE_LABELS[module ?? "programming"]}
            </p>
          )}
          <h1 className="mt-1 text-3xl font-black text-foreground md:text-4xl">{title}</h1>
          {description && <p className="mt-2 max-w-2xl text-sm text-muted md:text-base">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  )
}
