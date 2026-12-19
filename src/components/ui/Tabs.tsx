import type { ReactNode } from "react"
import { useState } from "react"
import { cn } from "../../lib/cn"

export type TabItem = {
  id: string
  label: string
  content: ReactNode
  disabled?: boolean
}

export type TabsProps = {
  tabs: TabItem[]
  defaultTab?: string
  value?: string
  onChange?: (id: string) => void
  className?: string
}

export function Tabs({ tabs, defaultTab, value, onChange, className }: TabsProps) {
  const [internal, setInternal] = useState(defaultTab ?? tabs[0]?.id)
  const active = value ?? internal
  const current = tabs.find((t) => t.id === active) ?? tabs[0]

  function select(id: string) {
    if (!value) setInternal(id)
    onChange?.(id)
  }

  return (
    <div className={cn("w-full", className)}>
      <div role="tablist" aria-label="Secciones" className="flex flex-wrap gap-2 border-b-2 border-border pb-2">
        {tabs.map((tab) => {
          const isActive = tab.id === current?.id
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`tab-panel-${tab.id}`}
              id={`tab-${tab.id}`}
              disabled={tab.disabled}
              onClick={() => select(tab.id)}
              className={cn(
                "rounded-button px-4 py-2 text-sm font-extrabold uppercase tracking-wide transition-[color,background-color,border-color] duration-150",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                "disabled:cursor-not-allowed disabled:opacity-50",
                isActive
                  ? "bg-primary/15 text-primary border-2 border-primary/40"
                  : "text-muted hover:text-foreground hover:bg-elevated border-2 border-transparent",
              )}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {current && (
        <div
          role="tabpanel"
          id={`tab-panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          className="pt-4"
        >
          {current.content}
        </div>
      )}
    </div>
  )
}
