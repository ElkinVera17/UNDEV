import { cn } from "../../lib/cn"
import type { MascotExpression } from "../../types"

export type MascotProps = {
  expression?: MascotExpression
  size?: "sm" | "md" | "lg"
  className?: string
  label?: string
}

const sizeMap = {
  sm: "size-16",
  md: "size-24",
  lg: "size-36",
}

const expressionLabel: Record<MascotExpression, string> = {
  happy: "Feliz",
  thinking: "Pensando",
  celebrating: "Celebrando",
  confused: "Confundido",
}

function Face({ expression }: { expression: MascotExpression }) {
  // Simple placeholder face that changes by expression; swap art later without touching usages.
  const eyeY = 38
  return (
    <g>
      <circle cx="38" cy={eyeY} r="4" fill="currentColor" />
      <circle cx="62" cy={eyeY} r="4" fill="currentColor" />
      {expression === "happy" && <path d="M40 58 Q50 68 60 58" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
      {expression === "thinking" && <path d="M44 62 H58" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />}
      {expression === "celebrating" && (
        <>
          <path d="M38 58 Q50 72 62 58" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 28 L34 20 L38 28 Z" fill="var(--color-accent)" />
          <path d="M62 28 L66 20 L70 28 Z" fill="var(--color-secondary)" />
        </>
      )}
      {expression === "confused" && (
        <>
          <path d="M40 64 Q50 56 60 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <text x="64" y="30" fontSize="16" fontWeight="800" fill="var(--color-accent)">?</text>
        </>
      )}
    </g>
  )
}

export function Mascot({ expression = "happy", size = "md", className, label }: MascotProps) {
  const aria = label ?? `Mascota UNDEV ${expressionLabel[expression].toLowerCase()}`
  return (
    <div
      role="img"
      aria-label={aria}
      className={cn(
        "inline-flex items-center justify-center rounded-full border-2 border-primary/40 bg-primary/10 text-primary",
        sizeMap[size],
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="size-3/4" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="3" />
        <Face expression={expression} />
      </svg>
    </div>
  )
}
