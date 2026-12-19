import { Brain, CheckCircle, Lightbulb, WarningCircle } from "@phosphor-icons/react"
import { useState } from "react"
import { Mascot, ProgressBar } from "../../../../components/shared"
import { Button, Textarea } from "../../../../components/ui"
import { evaluateExplanation } from "../../services/evaluateService"
import type { Evaluation, ExplainStep as ExplainStepType } from "../../types"

export function ExplainStep({
  step,
  lessonId,
  onFinish,
}: {
  step: ExplainStepType
  lessonId: string
  onFinish: (score: number) => void
}) {
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(false)
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null)

  const tooShort = text.trim().length < 20

  async function handleEvaluate() {
    setLoading(true)
    try {
      setEvaluation(await evaluateExplanation({ lessonId, explanation: text }))
    } finally {
      setLoading(false)
    }
  }

  return (
    <article className="flex flex-col gap-6">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-widest text-secondary">
          Reto final · IA
        </p>
        <h2 className="mt-1 text-xl font-black text-foreground md:text-2xl">{step.title}</h2>
        <p className="mt-2 text-sm text-muted md:text-base">{step.prompt}</p>
      </div>

      {!evaluation && (
        <>
          <Textarea
            label={`Tu explicación de "${step.concept}"`}
            hint="La IA te dará feedback: qué entendiste, qué confundiste y cómo mejorarlo."
            placeholder="Con mis palabras, diría que…"
            value={text}
            onChange={(event) => setText(event.target.value)}
            disabled={loading}
          />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Mascot expression="thinking" size="sm" />
              <span>
                {loading ? "Evaluando tu explicación…" : "Escribe al menos 20 caracteres."}
              </span>
            </div>
            <Button
              onClick={() => void handleEvaluate()}
              disabled={tooShort}
              loading={loading}
              leftIcon={<Brain size={18} weight="bold" />}
            >
              Evaluar mi explicación
            </Button>
          </div>
        </>
      )}

      {evaluation && (
        <div className="flex flex-col gap-4">
          <div className="rounded-card border-2 border-border bg-background p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-extrabold uppercase tracking-wide text-muted">
                Puntaje de la IA
              </p>
              <p className="text-2xl font-black text-primary">{evaluation.score}/100</p>
            </div>
            <ProgressBar
              value={evaluation.score}
              className="mt-3"
              tone={
                evaluation.score >= 70 ? "success" : evaluation.score >= 40 ? "warning" : "primary"
              }
            />
          </div>

          {evaluation.understood.length > 0 && (
            <ul className="flex flex-col gap-2">
              {evaluation.understood.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-success">
                  <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          {evaluation.confused.length > 0 && (
            <ul className="flex flex-col gap-2">
              {evaluation.confused.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-warning">
                  <WarningCircle size={18} weight="fill" className="mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          <p className="flex items-start gap-2 rounded-input border-2 border-info/40 bg-info/10 p-4 text-sm text-info">
            <Lightbulb size={18} weight="fill" className="mt-0.5 shrink-0" />
            {evaluation.tip}
          </p>

          <div className="flex justify-end">
            <Button onClick={() => onFinish(evaluation.score)}>Terminar lección</Button>
          </div>
        </div>
      )}
    </article>
  )
}
