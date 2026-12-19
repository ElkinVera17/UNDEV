import { Outlet } from "react-router-dom"
import { cn } from "../../lib/cn"
import { Toaster } from "../ui"
import { Footer } from "./Footer"
import { Header } from "./Header"
import { MobileTabBar } from "./MobileTabBar"
import { Sidebar } from "./Sidebar"

export type AppLayoutProps = {
  className?: string
  streakDays?: number
  xp?: number
  userName?: string
  onSearch?: (query: string) => void
  onNotifications?: () => void
}

export function AppLayout({ className, streakDays, xp, userName, onSearch, onNotifications }: AppLayoutProps) {
  return (
    <div className={cn("flex min-h-svh flex-col bg-background text-foreground", className)}>
      <Header
        streakDays={streakDays}
        xp={xp}
        userName={userName}
        onSearch={onSearch}
        onNotifications={onNotifications}
      />
      <div className="flex flex-1">
        <Sidebar />
        <main id="main-content" className="min-w-0 flex-1 px-4 pb-28 pt-6 md:px-6 md:pb-10 lg:px-8">
          <div className="mx-auto w-full max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
      <Footer />
      <MobileTabBar />
      <Toaster />
    </div>
  )
}
