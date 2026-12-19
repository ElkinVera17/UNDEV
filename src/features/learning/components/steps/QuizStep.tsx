import { ArrowRight, CheckCircle, XCircle } from "@phosphor-icons/react"
import { useState } from "react"
import { Button } from "../../../../components/ui"
import { cn } from "../../../../lib/cn"
import type { QuizStep as QuizStepType } from "../../types"

export function QuizStep({ step, onNext }: { step: QuizStepType; onNext: () => void }) {
  const [selected, setSelected] = useState<number | null>(null)
  const answered = selected !== null
  const isCorrect = selected === step.correctIndex

  return (
    <article className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-secondary">
          Reto rápido
        </p>
        <h2 className="mt-1 text-xl font-black text-foreground md:text-2xl">{step.question}</h2>
      </div>

      <div className="flex flex-col gap-3" role="group" aria-label="Opciones de respuesta">
        {step.options.map((option, index) => {
          const chosen = selected === index
          const showCorrect = answered && index === step.correctIndex
          return (
            <button
              key={option}
              type="button"
              disabled={answered}
              onClick={() => setSelected(index)}
              className={cn(
                "rounded-input border-2 px-4 py-3 text-left font-mono text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                !answered && "border-border bg-background text-foreground hover:border-primary/60",
                showCorrect && "border-success bg-success/10 text-success",
                chosen && !isCorrect && "border-error bg-error/10 text-error",
                answered && !chosen && !showCorrect && "border-border bg-background text-muted opacity-60",
              )}
            >
              {option}
            </button>
          )
        })}
      </div>

      {answered && (
        <div
          className={cn(
            "flex items-start gap-3 rounded-input border-2 p-4 text-sm",
            isCorrect
              ? "border-success/50 bg-success/10 text-success"
              : "border-error/50 bg-error/10 text-error",
          )}
        >
          {isCorrect ? (
            <CheckCircle size={20} weight="fill" className="shrink-0" />
          ) : (
            <XCircle size={20} weight="fill" className="shrink-0" />
          )}
          <div>
            <p className="font-bold">{isCorrect ? "¡Correcto!" : "No exactamente"}</p>
            <p className="mt-1 text-muted">{step.explanation}</p>
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <Button
          onClick={onNext}
          disabled={!answered}
          rightIcon={<ArrowRight size={18} weight="bold" />}
        >
          Continuar
        </Button>
      </div>
    </article>
  )
}
