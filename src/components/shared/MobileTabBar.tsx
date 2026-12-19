import { BookOpen, House, Translate, User, UsersThree } from "@phosphor-icons/react"
import type { ComponentType } from "react"
import { NavLink } from "react-router-dom"
import { cn } from "../../lib/cn"
import { NAV_ITEMS } from "../../lib/constants"

export type MobileTabBarProps = {
  className?: string
}

const icons: Record<string, ComponentType<{ size?: number | string; weight?: "bold" | "fill" }>> = {
  House,
  BookOpen,
  Translate,
  UsersThree,
  User,
}

export function MobileTabBar({ className }: MobileTabBarProps) {
  const items = NAV_ITEMS.filter((item) => item.mobile).slice(0, 5)
  return (
    <nav
      aria-label="Navegación principal móvil"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-around border-t-2 border-border bg-surface/95 px-2 backdrop-blur md:hidden",
        className,
      )}
    >
      {items.map((item) => {
        const Icon = icons[item.icon]
        return (
          <NavLink
            key={item.href}
            to={item.href}
            aria-label={item.label}
            className={({ isActive }) =>
              cn(
                "flex w-16 flex-col items-center justify-center gap-1 rounded-input px-1 py-2 text-[10px] font-extrabold",
                "transition-[color,background-color] duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                isActive ? "bg-primary/10 text-primary" : "text-muted hover:text-foreground",
              )
            }
          >
            {Icon && <Icon size={20} weight="bold" />}
            <span>{item.label}</span>
          </NavLink>
        )
      })}
    </nav>
  )
}
