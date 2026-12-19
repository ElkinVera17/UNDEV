import { Link } from "react-router-dom"
import { cn } from "../../lib/cn"

export type FooterProps = {
  className?: string
}

const links = [
  { label: "Acerca", href: "/acerca" },
  { label: "Comunidad", href: "/comunidad" },
  { label: "Contacto", href: "/contacto" },
]

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "mt-auto border-t-2 border-border bg-surface px-4 py-8 text-center md:px-6",
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 md:flex-row md:justify-between">
        <Link to="/" className="rounded-input text-lg font-black text-foreground" aria-label="UNDEV, ir al inicio">
          UNDEV<span className="text-secondary">.</span>
        </Link>
        <nav aria-label="Enlaces del pie de página" className="flex flex-wrap items-center justify-center gap-4 text-sm font-semibold text-muted">
          {links.map((link) => (
            <Link key={link.href} to={link.href} className="rounded-input transition-colors duration-150 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-muted">Hecho en Ecuador 🇪🇨 para el Hackathon</p>
      </div>
    </footer>
  )
}
