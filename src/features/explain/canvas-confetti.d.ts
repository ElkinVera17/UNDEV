declare module "canvas-confetti" {
  type ConfettiOptions = {
    particleCount?: number
    spread?: number
    origin?: { x?: number; y?: number }
    colors?: string[]
    startVelocity?: number
    gravity?: number
    scalar?: number
    disableForReducedMotion?: boolean
  }

  function confetti(options?: ConfettiOptions): Promise<null> | null
  export default confetti
}
