import type { HTMLAttributes } from "react"
import { cn } from "../../lib/cn"

export type SkeletonProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "text" | "circle" | "rect"
}

export function Skeleton({ className, variant = "rect", ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse bg-elevated",
        variant === "circle" && "rounded-full",
        variant === "text" && "h-4 w-full rounded-pill",
        variant === "rect" && "rounded-input",
        className,
      )}
      {...props}
    />
  )
}
