import { ArrowRight } from "@phosphor-icons/react"
import { Button } from "../../../../components/ui"
import type { ExplanationStep as ExplanationStepType } from "../../types"
import { ANIMATIONS } from "../../animations"

export function ExplanationStep({
  step,
  onNext,
}: {
  step: ExplanationStepType
  onNext: () => void
}) {
  const Animation = step.animation ? ANIMATIONS[step.animation] : null

  return (
    <article className="flex flex-col gap-6">
      <h2 className="text-2xl font-black text-foreground md:text-3xl">{step.title}</h2>

      <div className="flex flex-col gap-3 text-sm leading-relaxed text-muted md:text-base">
        {step.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {step.code && (
        <pre className="overflow-x-auto rounded-card border-2 border-border bg-background p-4 font-mono text-sm text-secondary">
          <code>{step.code}</code>
        </pre>
      )}

      {Animation && <Animation />}

      <div className="flex justify-end">
        <Button onClick={onNext} rightIcon={<ArrowRight size={18} weight="bold" />}>
          Continuar
        </Button>
      </div>
    </article>
  )
}
