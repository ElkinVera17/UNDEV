import { BookOpen, ChalkboardTeacher, House, Question, Translate, User, UsersThree } from "@phosphor-icons/react"
import type { ComponentType } from "react"
import { NavLink } from "react-router-dom"
import { cn } from "../../lib/cn"
import { NAV_ITEMS } from "../../lib/constants"
import { SignOut } from "@phosphor-icons/react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../features/auth"
import { Button } from "../ui/Button"

export type SidebarProps = {
  className?: string
}

const icons: Record<string, ComponentType<{ size?: number | string; weight?: "bold" | "fill" }>> = {
  House,
  BookOpen,
  Translate,
  ChalkboardTeacher,
  UsersThree,
  Question,
  User,
}

export function Sidebar({ className }: SidebarProps) {
  const { signOut } = useAuth()
  const navigate = useNavigate()
  const [signOutError, setSignOutError] = useState(false)

  async function handleSignOut() {
    setSignOutError(false)
    try {
      await signOut()
      navigate("/login", { replace: true })
    } catch {
      setSignOutError(true)
    }
  }

  return (
    <aside
      className={cn(
        "sticky top-16 hidden h-[calc(100svh-4rem)] w-16 shrink-0 border-r-2 border-border bg-surface p-3 md:block lg:w-64 lg:p-4",
        className,
      )}
      aria-label="Navegación principal"
    >
      <nav className="flex h-full flex-col gap-2" aria-label="Secciones">
        {NAV_ITEMS.map((item) => {
          const Icon = icons[item.icon]
          return (
            <NavLink
              key={item.href}
              to={item.href}
              title={item.label}
              aria-label={item.label}
              className={({ isActive }) =>
                cn(
                  "flex items-center justify-center gap-3 rounded-input border-2 px-3 py-3 text-sm font-extrabold text-muted",
                  "transition-[background-color,border-color,color] duration-150 hover:bg-elevated hover:text-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
                  "lg:justify-start",
                  isActive
                    ? "border-primary bg-primary/10 text-primary hover:border-primary hover:bg-primary/10 hover:text-primary"
                    : "border-transparent",
                )
              }
            >
              {Icon && <Icon size={22} weight="bold" />}
              <span className="hidden lg:inline">{item.label}</span>
            </NavLink>
          )
        })}
        <div className="mt-auto flex flex-col gap-2">
          {signOutError && <p className="text-xs font-semibold text-error" role="alert">No se pudo cerrar sesión. Inténtalo otra vez.</p>}
          <Button
            type="button"
            variant="ghost"
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            onClick={() => void handleSignOut()}
            className="w-full justify-center px-3 text-muted lg:justify-start"
            leftIcon={<SignOut size={22} weight="bold" aria-hidden="true" />}
          >
            <span className="hidden lg:inline">Cerrar sesión</span>
          </Button>
        </div>
      </nav>
    </aside>
  )
}
