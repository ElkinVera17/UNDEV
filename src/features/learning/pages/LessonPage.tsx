import { useNavigate, useParams } from "react-router-dom"
import { EmptyState } from "../../../components/shared"
import { LessonPlayer } from "../components/LessonPlayer"
import { getLesson } from "../data/lessons"

export function LessonPage() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const lesson = getLesson(lessonId)

  if (!lesson) {
    return (
      <EmptyState
        title="Lección no encontrada"
        description="Puede que el enlace esté mal escrito o que la lección ya no exista."
        actionLabel="Volver a Aprender"
        onAction={() => navigate("/aprender")}
      />
    )
  }

  return <LessonPlayer lesson={lesson} />
}
