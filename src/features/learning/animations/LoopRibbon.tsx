import { Play } from "@phosphor-icons/react"
import { useState } from "react"
import { Button } from "../../../components/ui"
import { cn } from "../../../lib/cn"

// Animación 2D: el bucle como una cinta de vueltas.
const ITERATIONS = [1, 2, 3]

export function LoopRibbon() {
  const [current, setCurrent] = useState(0)
  const [printed, setPrinted] = useState<number[]>([])
  const done = printed.length === ITERATIONS.length

  function runOnce() {
    if (done) {
      setPrinted([])
      setCurrent(0)
      return
    }
    setPrinted((prev) => [...prev, ITERATIONS[current]])
    setCurrent((index) => Math.min(index + 1, ITERATIONS.length - 1))
  }

  return (
    <figure className="flex flex-col gap-4 rounded-card border-2 border-dashed border-border bg-background p-6">
      <div className="flex items-center justify-between gap-2">
        {ITERATIONS.map((turn, index) => (
          <div
            key={turn}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 rounded-input border-2 p-2 font-mono text-xs transition-colors",
              printed.includes(turn)
                ? "border-success bg-success/10 text-success"
                : index === current && !done
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border bg-surface text-muted",
            )}
          >
            <span>i = {turn}</span>
            <span>{printed.includes(turn) ? `console.log(${turn})` : "…"}</span>
          </div>
        ))}
      </div>
      <figcaption className="text-sm text-muted">
        Cada vuelta avanza un tramo de la cinta:{" "}
        <code className="font-mono text-primary">for (let i = 1; i &lt;= 3; i++)</code>
      </figcaption>
      <Button
        size="sm"
        variant="outline"
        leftIcon={<Play size={16} weight="fill" />}
        onClick={runOnce}
      >
        {done ? "Reiniciar" : "Dar una vuelta"}
      </Button>
    </figure>
  )
}
