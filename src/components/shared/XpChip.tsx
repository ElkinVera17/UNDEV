import { Lightning } from "@phosphor-icons/react"
import { cn } from "../../lib/cn"

export type XpChipProps = {
  xp: number
  className?: string
}

export function XpChip({ xp, className }: XpChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border-2 border-primary/40 bg-primary/10 px-3 py-1.5 text-sm font-extrabold text-primary",
        className,
      )}
      aria-label={`${xp} puntos de experiencia`}
      title={`${xp} XP`}
    >
      <Lightning size={18} weight="fill" aria-hidden="true" />
      <span>{xp} XP</span>
    </span>
  )
}
