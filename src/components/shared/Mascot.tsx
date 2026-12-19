import type { CSSProperties } from "react"
import { useId } from "react"
import { motion, useReducedMotion } from "motion/react"
import owlImage from "../../assets/Buho_desarrollador.jpg"
import { cn } from "../../lib/cn"
import { MASCOT_NAME } from "../../lib/constants"
import type { MascotExpression } from "../../types"

export type MascotProps = {
  expression?: MascotExpression
  size?: "sm" | "md" | "lg"
  className?: string
  label?: string
}

const sizeMap = {
  sm: "w-16",
  md: "w-24",
  lg: "w-36",
}

const expressionLabel: Record<MascotExpression, string> = {
  happy: "Feliz",
  thinking: "Pensando",
  celebrating: "Celebrando",
  confused: "Confundido",
}

export function Mascot({ expression = "happy", size = "md", className, label }: MascotProps) {
  const reduceMotion = useReducedMotion()
  const filterId = `mascot-key-${useId().replace(/:/g, "")}`

  const animate =
    expression === "celebrating"
      ? { y: [0, -10, 0] }
      : expression === "confused"
        ? { rotate: [0, -3, 3, 0] }
        : { y: [0, -5, 0] }

  const transition =
    expression === "celebrating"
      ? { duration: 0.55, repeat: Infinity, repeatDelay: 2.2, ease: "easeOut" as const }
      : expression === "confused"
        ? { duration: 0.9, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut" as const }
        : { duration: 2.6, repeat: Infinity, ease: "easeInOut" as const }

  return (
    <>
      {/* The JPG has a white background: this filter turns near-white pixels transparent. */}
      <svg aria-hidden="true" focusable="false" className="absolute size-0 overflow-hidden">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.5512 -8.5824 -0.8664 0 11.4"
              result="alpha"
            />
            <feComposite in="SourceGraphic" in2="alpha" operator="in" />
          </filter>
        </defs>
      </svg>
      <motion.img
        src={owlImage}
        alt={label ?? `${MASCOT_NAME}, el búho desarrollador de UNDEV, con expresión ${expressionLabel[expression].toLowerCase()}`}
        width={1200}
        height={896}
        draggable={false}
        animate={reduceMotion ? undefined : animate}
        transition={reduceMotion ? undefined : transition}
        style={{ "--mascot-cutout": `url(#${filterId})` } as CSSProperties}
        className={cn("mascot-image h-auto select-none rounded-2xl object-contain", sizeMap[size], className)}
      />
    </>
  )
}
