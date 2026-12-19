import { Skeleton } from "../ui/Skeleton"

export type LoadingStateProps = {
  label?: string
  cards?: number
}

export function LoadingState({ label = "Cargando...", cards = 3 }: LoadingStateProps) {
  return (
    <section role="status" aria-live="polite" className="flex flex-col gap-4" aria-label={label}>
      <div className="flex items-center gap-3">
        <Skeleton variant="text" className="h-8 w-64" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3 rounded-card border-2 border-border bg-surface p-5">
            <Skeleton variant="rect" className="h-24 w-full" />
            <Skeleton variant="text" className="h-5 w-3/4" />
            <Skeleton variant="text" />
          </div>
        ))}
      </div>
      <span className="sr-only">{label}</span>
    </section>
  )
}
