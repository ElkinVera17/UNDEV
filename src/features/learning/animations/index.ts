import type { ComponentType } from "react"
import type { AnimationId } from "../types"
import { ArraySlots } from "./ArraySlots"
import { LoopRibbon } from "./LoopRibbon"
import { VariableBox } from "./VariableBox"

// Contrato Z3 → Z2: registro de animaciones por id.
export const ANIMATIONS: Record<AnimationId, ComponentType> = {
  "variable-box": VariableBox,
  "loop-ribbon": LoopRibbon,
  "array-slots": ArraySlots,
}
