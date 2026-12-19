import { useState } from "react"
import { cn } from "../../../lib/cn"

// Animación 2D: un array es una fila de casillas numeradas.
const FRUITS = ["manzana", "pera", "uva"]

export function ArraySlots() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <figure className="flex flex-col gap-4 rounded-card border-2 border-dashed border-border bg-background p-6">
      <div className="flex justify-center gap-3">
        {FRUITS.map((fruit, index) => (
          <button
            key={fruit}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={cn(
              "flex w-24 flex-col items-center gap-1 rounded-input border-2 p-3 transition-colors",
              active === index
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-surface text-foreground hover:border-primary/60",
            )}
          >
            <span className="text-xs font-bold text-muted">[{index}]</span>
            <span className="font-mono text-sm">{fruit}</span>
          </button>
        ))}
      </div>
      <p className="text-center font-mono text-sm text-muted">
        {active === null ? "Haz clic en una casilla" : `frutas[${active}] → "${FRUITS[active]}"`}
      </p>
      <figcaption className="text-sm text-muted">
        Cada casilla tiene un índice que empieza en 0: así se accede a un elemento.
      </figcaption>
    </figure>
  )
}
