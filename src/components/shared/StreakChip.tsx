import { Fire } from "@phosphor-icons/react"
import { cn } from "../../lib/cn"

export type StreakChipProps = {
  days: number
  className?: string
}

export function StreakChip({ days, className }: StreakChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border-2 border-accent/40 bg-accent/10 px-3 py-1.5 text-sm font-extrabold text-accent",
        className,
      )}
      aria-label={`Racha de ${days} días`}
      title={`Racha de ${days} días`}
    >
      <Fire size={18} weight="fill" aria-hidden="true" />
      <span>{days}</span>
    </span>
  )
}
