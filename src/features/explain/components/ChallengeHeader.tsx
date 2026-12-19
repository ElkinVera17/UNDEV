import { Brain, Lightbulb } from "@phosphor-icons/react"
import { Badge } from "../../../components/ui/Badge"
import type { Challenge } from "../challenges"

export type ChallengeHeaderProps = {
  challenge: Challenge
  index: number
  total: number
}

export function ChallengeHeader({ challenge, index, total }: ChallengeHeaderProps) {
  return (
    <header className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge tone="secondary" icon={<Brain size={14} weight="fill" aria-hidden="true" />}>
          {challenge.concept}
        </Badge>
        <span className="text-xs font-extrabold uppercase tracking-wide text-muted">
          Reto {index + 1} de {total}
        </span>
      </div>
      <h2 className="text-xl font-extrabold leading-snug text-foreground md:text-2xl">
        {challenge.prompt}
      </h2>
      <p className="flex items-start gap-2 text-sm text-muted">
        <Lightbulb
          size={18}
          weight="fill"
          className="mt-0.5 shrink-0 text-accent"
          aria-hidden="true"
        />
        {challenge.hint}
      </p>
    </header>
  )
}
