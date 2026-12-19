import { BookOpen, ChalkboardTeacher, Code, Lightbulb, Play, Sparkle, UsersThree } from "@phosphor-icons/react"
import { Link } from "react-router-dom"
import {
  EmptyState,
  HelpRequestCard,
  LessonCard,
  Mascot,
  StatCard,
} from "../components/shared"
import { Button } from "../components/ui"

export function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <section
        aria-labelledby="hero-title"
        className="relative overflow-hidden rounded-card border-2 border-border bg-surface"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/10"
        />
        <div className="relative grid gap-6 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8 lg:p-10">
          <div className="flex flex-col items-start gap-4">
            <p className="inline-flex items-center gap-2 rounded-pill border-2 border-border bg-elevated px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-secondary">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              Tu espacio de aprendizaje
            </p>
            <h1
              id="hero-title"
              className="text-balance text-3xl font-black leading-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              ¡Hola, Desarrollador! <span aria-hidden="true">👋</span>
            </h1>
            <p className="max-w-xl text-sm text-muted sm:text-base">
              Sigue tu ruta de aprendizaje, entiende el porqué detrás del código y explícalo con
              tus propias palabras.
            </p>
            <Button
              variant="primary"
              size="md"
              leftIcon={<Play size={18} weight="fill" />}
              rightIcon={<BookOpen size={18} weight="bold" />}
            >
              Continuar aprendiendo
            </Button>
          </div>

          <div className="relative mx-auto flex w-full max-w-64 items-center justify-center sm:max-w-72 md:max-w-80 lg:max-w-96">
            <span
              aria-hidden="true"
              className="absolute aspect-square w-44 rounded-full border-2 border-dashed border-primary/30 sm:w-56 md:w-64 lg:w-72"
            />
            <span aria-hidden="true" className="absolute -left-1 top-2 text-secondary">
              <Sparkle size={22} weight="fill" />
            </span>
            <span aria-hidden="true" className="absolute right-0 top-0 text-accent">
              <Sparkle size={16} weight="fill" />
            </span>
            <span aria-hidden="true" className="absolute bottom-4 right-2 text-primary">
              <Code size={20} weight="bold" />
            </span>
            <Mascot
              expression="happy"
              size="lg"
              className="relative w-48 sm:w-64 md:w-72 lg:w-80"
            />
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard variant="progress" label="Ruta de programación" value={68} helper="12 de 18 lecciones completadas" />
        <StatCard variant="streak" label="Racha actual" value={12} helper="¡No la pierdas hoy!" />
      </div>

      <section aria-labelledby="continue-title" className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 id="continue-title" className="text-xl font-extrabold text-foreground">Continúa donde lo dejaste</h2>
          <Link to="/ui-kit" className="rounded-input text-sm font-bold text-primary hover:underline">Ver UI kit →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <LessonCard
            module="programming"
            title="Funciones y alcance en JavaScript"
            description="Aprende cómo las funciones agrupan instrucciones y qué variables pueden ver."
            duration="12 min"
            progress={68}
            statusLabel="En curso"
            icon={<CodeIcon />}
          />
          <LessonCard
            module="english"
            title="Present perfect vs. past simple"
            description="Domina la diferencia para hablar de experiencias y hechos pasados."
            duration="9 min"
            progress={35}
            statusLabel="En curso"
            icon={<Lightbulb size={22} weight="fill" />}
          />
          <LessonCard
            module="community"
            title="Cómo dar feedback que ayuda"
            description="Comparte tus ideas sin desanimar a quien está aprendiendo."
            duration="7 min"
            statusLabel="Nuevo"
            icon={<UsersThree size={22} weight="fill" />}
          />
        </div>
      </section>

      <section aria-labelledby="help-title" className="flex flex-col gap-4">
        <h2 id="help-title" className="text-xl font-extrabold text-foreground">Ayuda reciente</h2>
        <HelpRequestCard
          id="h-1"
          title="No entiendo por qué mi bucle se detiene antes"
          author="Carlos Vélez"
          status="in_progress"
          createdAt="Hace 2 horas"
          module="programming"
          replies={3}
          showTimeline
        />
      </section>

      <div className="grid gap-4 md:grid-cols-2">
        <EmptyState
          title="Aún no tienes explicaciones guardadas"
          description="Cuando expliques un concepto a otro estudiante, aparecerá aquí para que lo repases."
          mascot={<Mascot expression="happy" size="md" />}
          actionLabel="Explicar un tema"
          onAction={() => {}}
        />
        <EmptyState
          title="Tu próximo proyecto te espera"
          description="Completa la ruta de programación para desbloquear el proyecto final."
          expression="celebrating"
        />
      </div>

      <div className="flex items-center gap-3 rounded-card border-2 border-border bg-surface p-4 text-sm text-muted">
        <ChalkboardTeacher size={22} weight="fill" className="text-primary" aria-hidden="true" />
        ¿Listo para enseñar? Explica lo que aprendiste y gana XP extra.
      </div>
    </div>
  )
}

function CodeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16" />
    </svg>
  )
}
