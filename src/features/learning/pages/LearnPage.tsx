import { ArrowRight, GraduationCap } from "@phosphor-icons/react"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { PageHeader, PathNode, ProgressBar } from "../../../components/shared"
import { Button, Skeleton } from "../../../components/ui"
import { LESSONS } from "../data/lessons"
import { getProgress } from "../services/progressService"
import type { LearningProgress } from "../types"

export function LearnPage() {
  const [progress, setProgress] = useState<LearningProgress | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    void getProgress().then(setProgress)
  }, [])

  const completed = progress?.completedLessons ?? []
  const doneCount = LESSONS.filter((lesson) => completed.includes(lesson.id)).length
  const currentLesson = LESSONS.find((lesson) => !completed.includes(lesson.id))

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        eyebrow="MÓDULO · PROGRAMACIÓN"
        title="Aprender"
        description="Tu ruta de fundamentos: explicación, reto y una explicación tuya evaluada por IA."
        icon={<GraduationCap size={26} weight="fill" />}
      />

      {!progress ? (
        <Skeleton className="h-40" />
      ) : (
        <section
          aria-labelledby="route-progress"
          className="rounded-card border-2 border-border bg-surface p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 id="route-progress" className="text-lg font-extrabold text-foreground">
              Progreso de la ruta
            </h2>
            <span className="text-sm font-bold text-muted">
              {doneCount} de {LESSONS.length} lecciones
            </span>
          </div>
          <ProgressBar value={doneCount} max={LESSONS.length} className="mt-4" />
          <div className="mt-5">
            {currentLesson ? (
              <Button
                onClick={() => navigate(`/aprender/${currentLesson.id}`)}
                rightIcon={<ArrowRight size={18} weight="bold" />}
              >
                {doneCount === 0 ? "Empezar" : "Continuar"}
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => navigate("/comunidad")}>
                ¡Ruta completada! Ir a la comunidad
              </Button>
            )}
          </div>
        </section>
      )}

      <section aria-labelledby="route-title" className="flex flex-col gap-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-secondary">Ruta · 01</p>
          <h2 id="route-title" className="mt-1 text-2xl font-black text-foreground">
            Fundamentos de programación
          </h2>
          <p className="mt-1 text-sm text-muted">
            Del primer algoritmo a tu primera explicación con IA.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {LESSONS.map((lesson, index) => {
            const isDone = completed.includes(lesson.id)
            const isCurrent = currentLesson?.id === lesson.id
            return (
              <PathNode
                key={lesson.id}
                index={index + 1}
                title={lesson.title}
                description={`${lesson.description} · ${lesson.duration}`}
                status={isDone ? "completed" : isCurrent ? "current" : "locked"}
                onClick={() => navigate(`/aprender/${lesson.id}`)}
              />
            )
          })}
          <PathNode
            title="Proyecto final"
            description="Aplica lo aprendido construyendo algo propio."
            status="locked"
          />
        </div>
      </section>
    </div>
  )
}
