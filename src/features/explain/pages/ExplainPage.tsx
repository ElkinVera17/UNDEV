import { useState } from "react"
import { ArrowLeft } from "@phosphor-icons/react"
import { Link } from "react-router-dom"
import { ErrorState } from "../../../components/shared/ErrorState"
import { Mascot } from "../../../components/shared/Mascot"
import { PageHeader } from "../../../components/shared/PageHeader"
import { Skeleton } from "../../../components/ui/Skeleton"
import { MASCOT_NAME } from "../../../lib/constants"
import type { MascotExpression } from "../../../types"
import { CHALLENGES } from "../challenges"
import { useExplain } from "../useExplain"
import { ChallengeHeader } from "../components/ChallengeHeader"
import { ExplainForm } from "../components/ExplainForm"
import { FeedbackPanel } from "../components/FeedbackPanel"

export function ExplainPage() {
  const [challengeIndex, setChallengeIndex] = useState(0)
  const [answer, setAnswer] = useState("")
  const challenge = CHALLENGES[challengeIndex]!
  const explain = useExplain(challenge)

  const mascotExpression: MascotExpression =
    explain.status === "result"
      ? (explain.result?.xp ?? 0) >= 10
        ? "celebrating"
        : "happy"
      : explain.status === "error"
        ? "confused"
        : "thinking"

  function nextChallenge() {
    setChallengeIndex((index) => (index + 1) % CHALLENGES.length)
    setAnswer("")
    explain.reset()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <Link
          to="/"
          className="inline-flex w-fit items-center gap-2 rounded-input text-sm font-bold text-muted transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          Volver a Inicio
        </Link>
        <PageHeader
          title="Explicar"
          description="Explica un concepto con tus propias palabras y recibe una revisión con ideas para mejorar."
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section
          aria-labelledby="challenge-title"
          className="flex flex-col gap-5 rounded-card border-2 border-border bg-surface p-5 md:p-6"
        >
          <ChallengeHeader challenge={challenge} index={challengeIndex} total={CHALLENGES.length} />
          <ExplainForm
            answer={answer}
            onAnswerChange={setAnswer}
            onSubmit={() => void explain.submit(answer)}
            isSubmitting={explain.status === "loading"}
          />
        </section>

        <aside className="flex flex-col gap-4" aria-label="Acompañamiento">
          <section className="flex items-center justify-between gap-4 rounded-card border-2 border-border bg-surface p-5">
            <div>
              <h2 className="text-lg font-extrabold text-foreground">
                Practica con {MASCOT_NAME}
              </h2>
              <p className="mt-1 text-sm text-muted">
                Al enviar tu respuesta, recibirás una revisión con ideas para mejorar.
              </p>
            </div>
            <Mascot expression={mascotExpression} size="lg" className="shrink-0" />
          </section>

          {explain.status === "loading" && (
            <div
              role="status"
              aria-live="polite"
              className="flex flex-col gap-3 rounded-card border-2 border-border bg-surface p-5"
            >
              <p className="text-sm font-bold text-muted">Analizando tu explicación...</p>
              <Skeleton variant="rect" className="h-20" />
              <Skeleton variant="rect" className="h-20" />
              <Skeleton variant="rect" className="h-20" />
            </div>
          )}

          {explain.status === "result" && explain.result && (
            <div className="rounded-card border-2 border-border bg-surface p-5">
              <FeedbackPanel
                result={explain.result}
                onRetry={explain.reset}
                onNext={nextChallenge}
              />
            </div>
          )}

          {explain.status === "error" && (
            <ErrorState message={explain.error ?? undefined} onRetry={explain.retry} />
          )}
        </aside>
      </div>
    </div>
  )
}
