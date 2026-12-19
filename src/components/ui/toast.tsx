import { CheckCircle, Info, WarningCircle, XCircle } from "@phosphor-icons/react"
import type { ReactNode } from "react"
import { toast as sonnerToast } from "sonner"

type ToastTone = "success" | "error" | "info" | "warning"

const toneConfig: Record<ToastTone, { icon: ReactNode; border: string; iconClass: string }> = {
  success: {
    icon: <CheckCircle size={20} weight="fill" />,
    border: "border-l-success",
    iconClass: "text-success",
  },
  error: {
    icon: <XCircle size={20} weight="fill" />,
    border: "border-l-error",
    iconClass: "text-error",
  },
  info: {
    icon: <Info size={20} weight="fill" />,
    border: "border-l-info",
    iconClass: "text-info",
  },
  warning: {
    icon: <WarningCircle size={20} weight="fill" />,
    border: "border-l-warning",
    iconClass: "text-warning",
  },
}

function showToast(tone: ToastTone, message: string, description?: string) {
  const cfg = toneConfig[tone]
  return sonnerToast.custom(
    () => (
      <div
        role="status"
        className={`flex w-full items-start gap-3 rounded-card border-2 border-border ${cfg.border} border-l-4 bg-surface p-4 text-foreground shadow-lg`}
      >
        <span className={`mt-0.5 shrink-0 ${cfg.iconClass}`}>{cfg.icon}</span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-foreground">{message}</p>
          {description && <p className="mt-1 text-xs text-muted">{description}</p>}
        </div>
      </div>
    ),
    { duration: 4000 },
  )
}

export const toast = {
  success: (message: string, description?: string) => showToast("success", message, description),
  error: (message: string, description?: string) => showToast("error", message, description),
  info: (message: string, description?: string) => showToast("info", message, description),
  warning: (message: string, description?: string) => showToast("warning", message, description),
}
