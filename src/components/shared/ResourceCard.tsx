import { ArrowUpRight, FileText, PlayCircle, ReadCvLogo, Wrench } from "@phosphor-icons/react"
import type { ReactNode } from "react"
import { cn } from "../../lib/cn"
import { MODULE_COLORS, MODULE_LABELS } from "../../lib/constants"
import type { Resource } from "../../types"
import { Badge } from "../ui/Badge"

export type ResourceCardProps = Resource & {
  onClick?: () => void
  className?: string
}

const typeIcons: Record<Resource["type"], ReactNode> = {
  video: <PlayCircle size={20} weight="fill" />,
  articulo: <FileText size={20} weight="fill" />,
  guia: <ReadCvLogo size={20} weight="fill" />,
  ejercicio: <Wrench size={20} weight="fill" />,
}

const typeLabels: Record<Resource["type"], string> = {
  video: "Video",
  articulo: "Artículo",
  guia: "Guía",
  ejercicio: "Ejercicio",
}

export function ResourceCard({ title, description, module, type, duration, onClick, className }: ResourceCardProps) {
  const color = MODULE_COLORS[module]
  const Comp = onClick ? "button" : "article"
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "group flex w-full flex-col gap-3 rounded-card border-2 border-border bg-surface p-5 text-left",
        "transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-primary/60",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-pill border px-3 py-1 text-xs font-bold"
          style={{ color, borderColor: `color-mix(in srgb, ${color} 40%, transparent)`, backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)` }}
        >
          {typeIcons[type]}
          {typeLabels[type]}
        </span>
        <ArrowUpRight
          size={18}
          weight="bold"
          className="shrink-0 text-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-muted">{MODULE_LABELS[module]}</p>
        <h3 className="mt-1 text-base font-extrabold text-foreground">{title}</h3>
        <p className="mt-2 text-sm text-muted line-clamp-2">{description}</p>
      </div>
      {duration && <Badge tone="muted" className="self-start">{duration}</Badge>}
    </Comp>
  )
}
