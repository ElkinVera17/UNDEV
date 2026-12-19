import { supabase } from "../../../lib/supabase"
import { getLesson } from "../data/lessons"
import type { Evaluation, EvaluationRequest } from "../types"

// Contrato Z4 → Z2: { lessonId, explanation } -> { score, understood, confused, tip }.
// 1. Intenta la Edge Function `evaluate-answer` (Gemini, con fallback propio en el servidor).
// 2. Si no hay Supabase configurado o la función no responde, evalúa localmente.
// Esta función SIEMPRE devuelve una Evaluation válida: nunca lanza.

const FALLBACK: Evaluation = {
  score: 60,
  understood: ["Captaste la idea general"],
  confused: [],
  tip: "Intenta agregar un ejemplo con tus palabras.",
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")

function isEvaluation(value: unknown): value is Evaluation {
  if (!value || typeof value !== "object") return false
  const v = value as Record<string, unknown>
  const isStringArray = (item: unknown) =>
    Array.isArray(item) && item.every((entry) => typeof entry === "string")
  return (
    typeof v.score === "number" &&
    v.score >= 0 &&
    v.score <= 100 &&
    isStringArray(v.understood) &&
    isStringArray(v.confused) &&
    typeof v.tip === "string"
  )
}

async function callEdgeFunction(req: EvaluationRequest): Promise<Evaluation | null> {
  if (!supabase) return null
  try {
    const { data, error } = await supabase.functions.invoke("evaluate-answer", { body: req })
    if (error) return null
    return isEvaluation(data) ? data : null
  } catch {
    return null
  }
}

function evaluateLocally(req: EvaluationRequest): Evaluation {
  const explanation = normalize(req.explanation.trim())
  if (explanation.length < 15) {
    return {
      ...FALLBACK,
      score: 25,
      understood: [],
      confused: ["Tu explicación es muy corta para evaluarla"],
      tip: "Escribe al menos una oración completa: qué es y para qué sirve.",
    }
  }

  const lesson = getLesson(req.lessonId)
  const explainStep = lesson?.steps.find((step) => step.type === "explain")
  const keyConcepts = explainStep?.type === "explain" ? explainStep.keyConcepts : []

  const matched = keyConcepts.filter((concept) => explanation.includes(normalize(concept)))
  const missing = keyConcepts.filter((concept) => !explanation.includes(normalize(concept)))
  const words = explanation.split(/\s+/).length
  const conceptRatio = keyConcepts.length > 0 ? matched.length / keyConcepts.length : 0.5
  const detail = Math.min(words / 40, 1)
  const score = Math.round(Math.min(95, 30 + conceptRatio * 45 + detail * 20))

  return {
    score,
    understood:
      matched.length > 0
        ? matched.map((concept) => `Mencionaste "${concept}"`)
        : ["Captaste la idea general"],
    confused: missing.map((concept) => `No quedó claro: "${concept}"`),
    tip:
      missing.length > 0
        ? `Buen intento. Para subir tu nota, conecta tu explicación con: ${missing.join(", ")}.`
        : "Muy bien: cubriste las ideas clave. Agrega un ejemplo concreto para redondearla.",
  }
}

export async function evaluateExplanation(req: EvaluationRequest): Promise<Evaluation> {
  const remote = await callEdgeFunction(req)
  if (remote) return remote
  return evaluateLocally(req)
}
