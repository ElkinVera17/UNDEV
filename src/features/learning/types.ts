export type AnimationId = "variable-box" | "loop-ribbon" | "array-slots"

export type ExplanationStep = {
  type: "explanation"
  title: string
  body: string[]
  code?: string
  animation?: AnimationId
}

export type DecisionOption = {
  label: string
  outcome: string
  success: boolean
}

export type DecisionStep = {
  type: "decision"
  title: string
  scenario: string
  question: string
  options: DecisionOption[]
  reflection: string
}

export type QuizStep = {
  type: "quiz"
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export type ExplainStep = {
  type: "explain"
  title: string
  prompt: string
  concept: string
  keyConcepts: string[]
}

export type LessonStep = ExplanationStep | DecisionStep | QuizStep | ExplainStep

export type Lesson = {
  id: string
  title: string
  description: string
  duration: string
  steps: LessonStep[]
}

/** Contrato Z4 → Z2: recibo { lessonId, explanation } y devuelvo { score, understood, confused, tip }. */
export type EvaluationRequest = {
  lessonId: string
  explanation: string
}

export type Evaluation = {
  score: number
  understood: string[]
  confused: string[]
  tip: string
}

export type LearningProgress = {
  completedLessons: string[]
  ratings: Record<string, number>
}
