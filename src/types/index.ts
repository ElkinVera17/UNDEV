export type ModuleKey = "programming" | "english" | "community"

export type LessonStatus = "locked" | "current" | "completed"

export type HelpStatus = "pending" | "in_progress" | "answered"

export type MascotExpression = "happy" | "thinking" | "celebrating" | "confused"

export type EvaluationResult = {
  entendiste: string
  confundiste: string
  mejorar: string
  xp: number
}

export type Resource = {
  id: string
  title: string
  description: string
  module: ModuleKey
  type: "video" | "articulo" | "guia" | "ejercicio"
  duration?: string
  href?: string
}

export type HelpRequest = {
  id: string
  title: string
  author: string
  status: HelpStatus
  createdAt: string
  module: ModuleKey
  replies?: number
}

export type NavItem = {
  label: string
  href: string
  icon: string
  mobile?: boolean
}
