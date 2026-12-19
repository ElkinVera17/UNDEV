import type { ReactNode } from "react"
import { useId, useState } from "react"
import { cn } from "../../lib/cn"

export type TooltipProps = {
  content: ReactNode
  children: ReactNode
  side?: "top" | "bottom"
  className?: string
}

export function Tooltip({ content, children, side = "top", className }: TooltipProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  return (
    <span
      className={cn("relative inline-flex", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      <span aria-describedby={open ? id : undefined} className="inline-flex">
        {children}
      </span>
      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-50 w-max max-w-56 -translate-x-1/2 rounded-input border border-border bg-elevated px-3 py-2 text-xs font-semibold text-foreground shadow-lg",
          "transition-[opacity,transform] duration-150",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          open ? "opacity-100 translate-y-0" : "opacity-0",
          !open && (side === "top" ? "translate-y-1" : "-translate-y-1"),
        )}
      >
        {content}
      </span>
    </span>
  )
}
