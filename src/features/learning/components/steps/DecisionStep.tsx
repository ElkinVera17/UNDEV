import { ArrowClockwise, ArrowRight, CheckCircle, XCircle } from "@phosphor-icons/react"
import { useState } from "react"
import { Button } from "../../../../components/ui"
import { cn } from "../../../../lib/cn"
import type { DecisionStep as DecisionStepType } from "../../types"

// Interacción 2D con un único efecto 3D: una tarjeta que voltea al tomar la decisión.
export function DecisionStep({
  step,
  onNext,
}: {
  step: DecisionStepType
  onNext: () => void
}) {
  const [chosen, setChosen] = useState<number | null>(null)
  const option = chosen === null ? null : step.options[chosen]

  return (
    <article className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-secondary">
          Interactúa · Toma una decisión
        </p>
        <h2 className="mt-1 text-xl font-black text-foreground md:text-2xl">{step.title}</h2>
        <p className="mt-2 text-sm text-muted md:text-base">{step.scenario}</p>
      </div>

      <div style={{ perspective: "1200px" }}>
        <div
          className="relative h-52 w-full"
          style={{
            transformStyle: "preserve-3d",
            transform: chosen !== null ? "rotateY(180deg)" : "rotateY(0deg)",
            transition: "transform 700ms cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* Cara frontal: la decisión */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-5 rounded-card border-2 border-border bg-background p-6"
            style={{ backfaceVisibility: "hidden" }}
          >
            <p className="text-center text-base font-bold text-foreground md:text-lg">
              {step.question}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {step.options.map((opt, index) => (
                <Button
                  key={opt.label}
                  variant={index === 0 ? "primary" : "secondary"}
                  onClick={() => setChosen(index)}
                >
                  {opt.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Cara trasera: el resultado */}
          <div
            className={cn(
              "absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-card border-2 p-6",
              option?.success
                ? "border-success/60 bg-success/10"
                : "border-error/60 bg-error/10",
            )}
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            {option?.success ? (
              <CheckCircle size={40} weight="fill" className="text-success" />
            ) : (
              <XCircle size={40} weight="fill" className="text-error" />
            )}
            <p
              className={cn(
                "text-center text-lg font-black",
                option?.success ? "text-success" : "text-error",
              )}
            >
              {option?.outcome}
            </p>
            <p className="text-center text-sm text-muted">{step.reflection}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {chosen !== null && (
          <Button
            variant="outline"
            leftIcon={<ArrowClockwise size={18} weight="bold" />}
            onClick={() => setChosen(null)}
          >
            Probar otra opción
          </Button>
        )}
        <Button
          className="ml-auto"
          onClick={onNext}
          disabled={chosen === null}
          rightIcon={<ArrowRight size={18} weight="bold" />}
        >
          Continuar
        </Button>
      </div>
    </article>
  )
}
