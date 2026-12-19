import { useEffect, useRef, useState } from "react"
import confetti from "canvas-confetti"
import { animate, useReducedMotion } from "motion/react"
import { FeedbackBlock } from "../../../components/shared/FeedbackBlock"
import { XpChip } from "../../../components/shared/XpChip"
import { Button } from "../../../components/ui/Button"
import type { EvaluationResult } from "../../../types"

export type FeedbackPanelProps = {
  result: EvaluationResult
  onRetry: () => void
  onNext: () => void
}

function tokenColors(): string[] {
  const styles = getComputedStyle(document.documentElement)
  return ["--color-primary", "--color-secondary", "--color-accent"]
    .map((token) => styles.getPropertyValue(token).trim())
    .filter(Boolean)
}

export function FeedbackPanel({ result, onRetry, onNext }: FeedbackPanelProps) {
  const reduceMotion = useReducedMotion()
  const panelRef = useRef<HTMLElement>(null)
  const confettiFired = useRef(false)
  const [animatedXp, setAnimatedXp] = useState(0)
  const xp = reduceMotion ? result.xp : animatedXp

  useEffect(() => {
    panelRef.current?.focus()
  }, [result])

  useEffect(() => {
    if (reduceMotion) return
    const controls = animate(0, result.xp, {
      duration: 0.8,
      ease: "easeOut",
      onUpdate: (value) => setAnimatedXp(Math.round(value)),
    })
    return () => controls.stop()
  }, [result.xp, reduceMotion])

  useEffect(() => {
    if (reduceMotion || confettiFired.current) return
    confettiFired.current = true
    void confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 38,
      origin: { y: 0.7 },
      colors: tokenColors(),
      disableForReducedMotion: true,
    })
  }, [reduceMotion])

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      aria-live="polite"
      aria-label="Resultado de tu explicación"
      className="flex flex-col gap-4 focus:outline-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-foreground">Tu revisión</h2>
        <div aria-hidden="true">
          <XpChip xp={xp} />
        </div>
        <span className="sr-only">Ganaste {result.xp} XP por tu explicación.</span>
      </div>
      <FeedbackBlock kind="understood" title="Lo que entendiste">
        {result.entendiste}
      </FeedbackBlock>
      <FeedbackBlock kind="confused" title="Lo que confundiste">
        {result.confundiste}
      </FeedbackBlock>
      <FeedbackBlock kind="improve" title="Cómo mejorar">
        {result.mejorar}
      </FeedbackBlock>
      <div className="flex flex-wrap gap-3">
        <Button variant="outline" onClick={onRetry}>
          Intentar de nuevo
        </Button>
        <Button onClick={onNext}>Siguiente reto</Button>
      </div>
    </section>
  )
}
