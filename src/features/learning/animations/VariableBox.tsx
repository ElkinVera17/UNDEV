import { ArrowClockwise } from "@phosphor-icons/react"
import { motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { Button } from "../../../components/ui"

// Animación 2D: una variable es una caja con nombre y valor.
export function VariableBox() {
  const [value, setValue] = useState(15)
  const reduce = useReducedMotion()

  return (
    <figure className="flex flex-col items-center gap-4 rounded-card border-2 border-dashed border-border bg-background p-6">
      <div className="flex flex-col items-center gap-2">
        <span className="rounded-pill bg-primary/15 px-3 py-1 font-mono text-xs font-bold text-primary">
          edad
        </span>
        <div className="flex size-24 items-center justify-center rounded-card border-2 border-primary bg-surface shadow-glow">
          <motion.span
            key={value}
            initial={reduce ? false : { y: -14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl font-black text-foreground"
          >
            {value}
          </motion.span>
        </div>
      </div>
      <figcaption className="text-center text-sm text-muted">
        La caja <code className="font-mono text-primary">edad</code> guarda un valor. Puedes
        cambiarlo sin renombrar la caja.
      </figcaption>
      <Button
        size="sm"
        variant="outline"
        leftIcon={<ArrowClockwise size={16} weight="bold" />}
        onClick={() => setValue((current) => current + 1)}
      >
        edad = edad + 1
      </Button>
    </figure>
  )
}
