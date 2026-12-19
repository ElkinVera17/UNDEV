import { useCallback, useRef, useState } from "react"
import { toast } from "../../components/ui/toast"
import type { EvaluationResult } from "../../types"
import { MAX_ANSWER_LENGTH, MIN_ANSWER_LENGTH, evaluateExplanation } from "./api"
import type { Challenge } from "./challenges"

export type ExplainStatus = "idle" | "loading" | "result" | "error"

export function useExplain(challenge: Challenge) {
  const [status, setStatus] = useState<ExplainStatus>("idle")
  const [result, setResult] = useState<EvaluationResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const inFlight = useRef(false)
  const lastAnswer = useRef("")

  const submit = useCallback(
    async (rawAnswer: string) => {
      const answer = rawAnswer.trim().slice(0, MAX_ANSWER_LENGTH)
      if (inFlight.current || answer.length < MIN_ANSWER_LENGTH) return

      inFlight.current = true
      lastAnswer.current = answer
      setStatus("loading")
      setResult(null)
      setError(null)

      try {
        const evaluation = await evaluateExplanation({
          concept: challenge.concept,
          prompt: challenge.prompt,
          answer,
        })
        setResult(evaluation)
        setStatus("result")
        toast.success(`Explicación evaluada +${evaluation.xp} XP`)
      } catch {
        setError("No pudimos evaluar tu explicación. Revisa tu conexión e inténtalo de nuevo.")
        setStatus("error")
        toast.error("No se pudo evaluar tu explicación")
      } finally {
        inFlight.current = false
      }
    },
    [challenge],
  )

  const retry = useCallback(() => {
    void submit(lastAnswer.current)
  }, [submit])

  const reset = useCallback(() => {
    setStatus("idle")
    setResult(null)
    setError(null)
  }, [])

  return { status, result, error, submit, retry, reset }
}
