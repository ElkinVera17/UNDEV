import { Bell, MagnifyingGlass } from "@phosphor-icons/react"
import { Link } from "react-router-dom"
import { cn } from "../../lib/cn"
import { Avatar } from "../ui/Avatar"
import { Button } from "../ui/Button"
import { Tooltip } from "../ui/Tooltip"
import { StreakChip } from "./StreakChip"
import { ThemeToggle } from "./ThemeToggle"
import { XpChip } from "./XpChip"

export type HeaderProps = {
  streakDays?: number
  xp?: number
  userName?: string
  onSearch?: (query: string) => void
  onNotifications?: () => void
  className?: string
}

export function Header({ streakDays = 0, xp = 0, userName = "Estudiante", onSearch, onNotifications, className }: HeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-16 items-center gap-3 border-b-2 border-border bg-surface/95 px-4 backdrop-blur md:px-6",
        className,
      )}
    >
      <Link
        to="/"
        aria-label="UNDEV, ir al inicio"
        className="flex shrink-0 items-center rounded-input font-black text-xl tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        UNDEV<span className="text-secondary">.</span>
      </Link>

      <div className="relative mx-auto hidden w-full max-w-md md:block">
        <MagnifyingGlass size={18} weight="bold" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          aria-label="Buscar temas, conceptos o rutas"
          placeholder="Buscar temas, conceptos o rutas..."
          onChange={(e) => onSearch?.(e.target.value)}
          className="h-10 w-full rounded-input border-2 border-border bg-background pl-10 pr-4 text-sm text-foreground placeholder:text-muted transition-[border-color] duration-150 hover:border-primary/60 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </div>

      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <StreakChip days={streakDays} />
        <XpChip xp={xp} />
        <Tooltip content="Notificaciones">
          <Button
            variant="ghost"
            size="sm"
            aria-label="Ver notificaciones"
            onClick={onNotifications}
            className="h-10 w-10 px-0"
          >
            <Bell size={20} weight="bold" />
          </Button>
        </Tooltip>
        <Avatar name={userName} size="sm" />
        <ThemeToggle />
      </div>
    </header>
  )
}
