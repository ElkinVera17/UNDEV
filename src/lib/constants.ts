import type { HelpStatus, ModuleKey, NavItem } from "../types"

// Mascot name lives here so it can change once without touching every screen.
export const MASCOT_NAME = "Kintu"

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "/", icon: "House", mobile: true },
  { label: "Aprender", href: "/aprender", icon: "BookOpen", mobile: true },
  { label: "Inglés", href: "/ingles", icon: "Translate", mobile: true },
  { label: "Explicar", href: "/explicar", icon: "ChalkboardTeacher" },
  { label: "Comunidad", href: "/comunidad", icon: "UsersThree", mobile: true },
  { label: "Pedir ayuda", href: "/ayuda", icon: "Question" },
  { label: "Perfil", href: "/perfil", icon: "User", mobile: true },
]

export const MODULE_COLORS: Record<ModuleKey, string> = {
  programming: "var(--color-module-programming)",
  english: "var(--color-module-english)",
  community: "var(--color-module-community)",
}

export const MODULE_LABELS: Record<ModuleKey, string> = {
  programming: "Programación",
  english: "Inglés",
  community: "Comunidad",
}

export const HELP_STATUS_LABELS: Record<HelpStatus, string> = {
  pending: "Pendiente",
  in_progress: "En proceso",
  answered: "Respondida",
}

export const HELP_STATUS_TONE: Record<HelpStatus, "warning" | "info" | "success"> = {
  pending: "warning",
  in_progress: "info",
  answered: "success",
}
