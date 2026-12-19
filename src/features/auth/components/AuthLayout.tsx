import type { ReactNode } from "react"
import { OwlIllustration } from "./OwlIllustration"

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <main className="relative isolate min-h-svh overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-40 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-44 -right-20 size-96 rounded-full bg-secondary/10 blur-3xl" />
      <div className="relative mx-auto grid min-h-svh w-full max-w-7xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <section className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="flex items-center gap-1 text-4xl font-black tracking-tight sm:text-5xl">
            <span>UNDEV</span><span className="text-secondary" aria-hidden="true">.</span>
          </div>
          <h1 className="mt-5 max-w-xl text-balance text-3xl font-black leading-tight sm:text-4xl">
            Aprende. Comprende.<br /><span className="text-primary">Expl?calo.</span>
          </h1>
          <p className="mt-4 max-w-md text-base text-muted sm:text-lg">
            Domina la tecnolog?a y demuestra lo que realmente sabes.
          </p>
          <OwlIllustration className="mt-5 w-56 sm:w-72 lg:mt-7 lg:w-full lg:max-w-lg" />
        </section>

        <section className="mx-auto w-full max-w-lg border-t-2 border-border pt-8 lg:border-l-2 lg:border-t-0 lg:py-8 lg:pl-12">
          <div className="mb-6 text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-secondary">Tu espacio de aprendizaje</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">{title}</h2>
            <p className="mt-2 text-muted">{subtitle}</p>
          </div>
          {children}
          <div className="mt-6 text-center text-sm text-muted">{footer}</div>
        </section>
      </div>
    </main>
  )
}
