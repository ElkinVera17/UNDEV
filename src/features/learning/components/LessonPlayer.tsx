import { ArrowLeft } from "@phosphor-icons/react"
import { motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { ProgressBar } from "../../../components/shared"
import { toast } from "../../../components/ui"
import { saveLessonResult } from "../services/progressService"
import type { Lesson } from "../types"
import { DecisionStep } from "./steps/DecisionStep"
import { ExplainStep } from "./steps/ExplainStep"
import { ExplanationStep } from "./steps/ExplanationStep"
import { QuizStep } from "./steps/QuizStep"

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [stepIndex, setStepIndex] = useState(0)
  const navigate = useNavigate()
  const reduce = useReducedMotion()

  const step = lesson.steps[stepIndex]
  if (!step) return null

  const next = () => setStepIndex((index) => Math.min(index + 1, lesson.steps.length - 1))

  async function finish(score: number) {
    await saveLessonResult(lesson.id, score)
    toast.success("¡Lección completada!", `${lesson.title} · ${score}/100`)
    navigate("/aprender")
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          to="/aprender"
          className="inline-flex items-center gap-2 text-sm font-bold text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft size={18} weight="bold" /> Salir
        </Link>
        <span className="text-xs font-bold uppercase tracking-wide text-muted">
          Paso {stepIndex + 1} de {lesson.steps.length}
        </span>
      </div>

      <ProgressBar value={stepIndex + 1} max={lesson.steps.length} />

      <motion.section
        key={stepIndex}
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="rounded-card border-2 border-border bg-surface p-6 md:p-8"
      >
        {step.type === "explanation" && <ExplanationStep step={step} onNext={next} />}
        {step.type === "decision" && <DecisionStep step={step} onNext={next} />}
        {step.type === "quiz" && <QuizStep step={step} onNext={next} />}
        {step.type === "explain" && (
          <ExplainStep step={step} lessonId={lesson.id} onFinish={(score) => void finish(score)} />
        )}
      </motion.section>
    </div>
  )
}
