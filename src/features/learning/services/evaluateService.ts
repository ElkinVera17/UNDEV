import { getLesson } from "../data/lessons"
import type { Evaluation, EvaluationRequest } from "../types"

// MOCK: Z4 todavía no despliega la Edge Function `evaluate-answer` (Gemini).
// Cuando exista, reemplazar el cuerpo por:
//   const { data, error } = await supabase.functions.invoke("evaluate-answer", { body: req })
//   if (error || !data) return FALLBACK
//   return data as Evaluation
// Contrato: { lessonId, explanation } -> { score, understood, confused, tip }.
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

export async function evaluateExplanation(req: EvaluationRequest): Promise<Evaluation> {
  // Simula la latencia de la IA para mostrar el estado de carga.
  await new Promise((resolve) => setTimeout(resolve, 700))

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
