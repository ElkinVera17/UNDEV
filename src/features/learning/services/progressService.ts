import type { LearningProgress } from "../types"

// MOCK: persistencia local mientras Z1 (auth) y el cliente Supabase estén listos.
// Cuando existan, reemplazar por la tabla `progress` (user_id, completed_lessons, ratings).
// Contrato:
//   getProgress(): Promise<LearningProgress>
//   saveLessonResult(lessonId, score): Promise<LearningProgress>

const STORAGE_KEY = "undev:learning-progress"

const EMPTY: LearningProgress = { completedLessons: [], ratings: {} }

export async function getProgress(): Promise<LearningProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Partial<LearningProgress>
    return {
      completedLessons: parsed.completedLessons ?? [],
      ratings: parsed.ratings ?? {},
    }
  } catch {
    return EMPTY
  }
}

export async function saveLessonResult(lessonId: string, score: number): Promise<LearningProgress> {
  const current = await getProgress()
  const next: LearningProgress = {
    completedLessons: current.completedLessons.includes(lessonId)
      ? current.completedLessons
      : [...current.completedLessons, lessonId],
    ratings: { ...current.ratings, [lessonId]: score },
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  return next
}
