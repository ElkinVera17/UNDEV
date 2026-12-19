import { Moon, Sun } from "@phosphor-icons/react"
import { useEffect, useState } from "react"
import { Button } from "../ui/Button"

const STORAGE_KEY = "undev-theme"

function getInitialTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "dark"
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored === "light" || stored === "dark") return stored
  return "dark"
}

function applyTheme(theme: "dark" | "light") {
  const root = document.documentElement
  root.classList.toggle("light", theme === "light")
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">(getInitialTheme)

  useEffect(() => {
    applyTheme(theme)
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const next = theme === "dark" ? "light" : "dark"
  const label = theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={label}
      title={label}
      onClick={() => setTheme(next)}
      className="h-10 w-10 px-0"
    >
      {theme === "dark" ? <Sun size={20} weight="bold" /> : <Moon size={20} weight="bold" />}
    </Button>
  )
}
