import type { EvaluationResult } from "../../types"

export const MAX_ANSWER_LENGTH = 900
export const MIN_ANSWER_LENGTH = 20

export type EvaluateExplanationInput = {
  concept: string
  prompt: string
  answer: string
}

type SupabaseClientLike = {
  functions: {
    invoke: (name: string, options: { body: unknown }) => Promise<{ data: unknown; error: unknown }>
  }
}

// The shared Supabase client may not exist yet (src/lib/supabase.ts can be empty),
// so this feature works with the mock until one is exported.
async function findSupabaseClient(): Promise<SupabaseClientLike | null> {
  try {
    // El cliente real (lib/supabase) es más estricto que este tipo estructural;
    // el cast mantiene la abstracción sin cambiar el comportamiento.
    const module = (await import("../../lib/supabase")) as unknown as {
      supabase?: SupabaseClientLike
      default?: SupabaseClientLike
    }
    return module.supabase ?? module.default ?? null
  } catch {
    return null
  }
}

function isEvaluationResult(value: unknown): value is EvaluationResult {
  if (!value || typeof value !== "object") return false
  const candidate = value as Record<string, unknown>
  return (
    typeof candidate.entendiste === "string" &&
    typeof candidate.confundiste === "string" &&
    typeof candidate.mejorar === "string" &&
    typeof candidate.xp === "number"
  )
}

const MOCK_DELAY_MS = 1500

function buildMock({ concept, answer }: EvaluateExplanationInput): EvaluationResult {
  const wordCount = answer.split(/\s+/).filter(Boolean).length
  const hasExample = /(por ejemplo|imagina|como cuando|es como)/i.test(answer)
  return {
    entendiste: `Diste una idea correcta de ${concept} y la relacionaste con lo que hace dentro de un programa.`,
    confundiste:
      wordCount < 30
        ? `La idea de ${concept} quedó incompleta: no alcanzaste a explicar cuándo se usa ni qué cambia en el código.`
        : `Al explicar ${concept} mezclaste el concepto con su sintaxis; separa primero la idea y luego muestra cómo se escribe.`,
    mejorar: hasExample
      ? `Buen ejemplo. Ahora contrástalo con un caso límite para demostrar que dominas ${concept}.`
      : `Agrega un ejemplo corto, de código o del día a día, para que ${concept} se entienda sin conocimiento previo.`,
    xp: Math.min(30, Math.max(4, Math.round(wordCount / 6) + (hasExample ? 6 : 0))),
  }
}

async function mockWithDelay(input: EvaluateExplanationInput): Promise<EvaluationResult> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS))
  return buildMock(input)
}

export async function evaluateExplanation(input: EvaluateExplanationInput): Promise<EvaluationResult> {
  const payload: EvaluateExplanationInput = {
    concept: input.concept.trim(),
    prompt: input.prompt.trim(),
    answer: input.answer.trim().slice(0, MAX_ANSWER_LENGTH),
  }

  if (import.meta.env.VITE_USE_MOCK === "true") return mockWithDelay(payload)

  try {
    const client = await findSupabaseClient()
    if (!client) return mockWithDelay(payload)

    // Edge Function contract: body { concept, prompt, answer }
    // and response { entendiste, confundiste, mejorar, xp }.
    const { data, error } = await client.functions.invoke("evaluate-answer", { body: payload })
    if (error) throw error
    if (!isEvaluationResult(data)) throw new Error("Respuesta inválida de evaluate-answer")
    return data
  } catch {
    return mockWithDelay(payload)
  }
}
