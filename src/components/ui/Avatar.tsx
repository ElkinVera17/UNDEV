import type { ImgHTMLAttributes } from "react"
import { cn } from "../../lib/cn"

export type AvatarProps = ImgHTMLAttributes<HTMLImageElement> & {
  name: string
  size?: "sm" | "md" | "lg"
}

const sizeStyles = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("")
}

export function Avatar({ name, src, alt, size = "md", className, ...props }: AvatarProps) {
  const label = alt ?? name
  if (src) {
    return (
      <img
        src={src}
        alt={label}
        className={cn("rounded-full border-2 border-border object-cover bg-elevated", sizeStyles[size], className)}
        {...props}
      />
    )
  }
  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "inline-flex items-center justify-center rounded-full border-2 border-primary/40 bg-primary/20 font-extrabold text-primary",
        sizeStyles[size],
        className,
      )}
    >
      {initials(name)}
    </span>
  )
}
