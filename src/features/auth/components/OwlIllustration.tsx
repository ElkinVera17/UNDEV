import { motion, useReducedMotion } from "motion/react"

export function OwlIllustration({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion()
  const float = reduceMotion ? { y: 0 } : { y: [0, -6, 0] }

  return (
    <svg
      viewBox="0 0 520 390"
      role="img"
      aria-label="B?ho de UNDEV con una tableta de c?digo"
      className={`h-auto w-full overflow-visible ${className ?? ""}`}
    >
      <circle cx="259" cy="183" r="155" className="fill-primary/10" />
      <circle cx="260" cy="183" r="125" className="fill-secondary/10" />
      <path d="M63 310c48-34 82-31 122-5" className="fill-none stroke-secondary/40" strokeWidth="3" />
      <path d="M342 75c35 7 65 28 84 55" className="fill-none stroke-primary/50" strokeWidth="3" />

      <motion.g
        animate={float}
        transition={reduceMotion ? undefined : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="285" cy="346" rx="116" ry="19" className="fill-background/60" />

        <path
          d="M203 296c-15-23-24-59-24-100V132c0-51 39-91 87-91l28 32 27-32c48 0 87 40 87 91v64c0 43-9 78-27 101-22 28-53 42-91 42s-68-14-87-43Z"
          className="fill-elevated stroke-secondary"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path d="m228 91 38-46 30 39 33-39 38 48c-26 12-48 17-71 17-24 0-45-6-68-19Z" className="fill-secondary/50" />
        <path
          d="M214 178c0-39 29-68 65-68 17 0 32 7 44 19 12-12 28-19 45-19 36 0 65 29 65 68 0 44-39 83-87 83h-45c-48 0-87-39-87-83Z"
          className="fill-background stroke-primary"
          strokeWidth="6"
        />

        <ellipse cx="277" cy="181" rx="29" ry="34" className="fill-surface stroke-secondary" strokeWidth="5" />
        <ellipse cx="361" cy="181" rx="29" ry="34" className="fill-surface stroke-secondary" strokeWidth="5" />
        <circle cx="282" cy="185" r="13" className="fill-primary" />
        <circle cx="356" cy="185" r="13" className="fill-primary" />
        <circle cx="287" cy="178" r="5" className="fill-foreground" />
        <circle cx="361" cy="178" r="5" className="fill-foreground" />
        <path d="m306 216 13-17 13 17-13 11-13-11Z" className="fill-accent" />

        <path
          d="M239 256c8 35 28 56 62 64l-25 23c-20-7-41-23-53-42l16-45Zm123 0c-8 35-28 56-62 64l25 23c20-7 41-23 53-42l-16-45Z"
          className="fill-primary stroke-secondary/50"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path d="M295 300h40" className="stroke-secondary" strokeWidth="4" strokeLinecap="round" />
        <text x="315" y="319" textAnchor="middle" className="fill-foreground text-[12px] font-extrabold tracking-wider">UNDEV</text>
      </motion.g>

      <motion.g
        animate={reduceMotion ? { y: 0 } : { y: [0, -3, 0] }}
        transition={reduceMotion ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="m185 274-32 31-24-2 6-20 22-29 26 20Z" className="fill-elevated stroke-secondary" strokeWidth="5" strokeLinejoin="round" />
        <rect x="48" y="231" width="138" height="86" rx="15" className="fill-surface stroke-secondary" strokeWidth="6" />
        <rect x="58" y="241" width="118" height="64" rx="9" className="fill-background" />
        <text x="117" y="283" textAnchor="middle" className="fill-secondary font-mono text-[32px] font-bold">&lt;/&gt;</text>
        <path d="M103 322h28" className="stroke-secondary/70" strokeWidth="5" strokeLinecap="round" />
      </motion.g>
    </svg>
  )
}
