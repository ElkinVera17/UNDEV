import { WarningCircle } from "@phosphor-icons/react"
import { Button } from "../ui/Button"
import { Mascot } from "./Mascot"

export type ErrorStateProps = {
  title?: string
  message?: string
  onRetry?: () => void
  retryLabel?: string
}

export function ErrorState({
  title = "Algo salió mal",
  message = "No pudimos cargar esta información. Inténtalo de nuevo.",
  onRetry,
  retryLabel = "Reintentar",
}: ErrorStateProps) {
  return (
    <section
      role="alert"
      className="flex flex-col items-center justify-center gap-4 rounded-card border-2 border-error/40 bg-error/5 p-8 text-center"
    >
      <div className="flex items-center gap-4">
        <WarningCircle size={32} weight="fill" className="text-error" aria-hidden="true" />
        <Mascot expression="confused" size="md" />
      </div>
      <div>
        <h2 className="text-xl font-extrabold text-foreground">{title}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">{message}</p>
      </div>
      {onRetry && <Button variant="danger" onClick={onRetry}>{retryLabel}</Button>}
    </section>
  )
}
