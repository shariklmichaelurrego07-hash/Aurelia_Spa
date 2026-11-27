import { useState } from "react"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { navLinks } from "../data/content"
import Brand from "./Brand"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-rose-100/80 bg-canvas/85 backdrop-blur-md">
      <nav
        className="container-page flex h-20 items-center justify-between"
        aria-label="Navegación principal"
      >
        <a href="#inicio" onClick={close}>
          <Brand />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-muted transition-all duration-200 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
            >
              {link.label}
            </a>
          ))}
          <a href="#captura" className="btn-primary">
            Empezar prueba
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-xl border border-rose-200 bg-white text-ink transition-all duration-200 hover:border-gold-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="container-page border-t border-rose-100 bg-canvas pb-6 pt-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={close}
                className="rounded-xl px-3 py-3 text-sm font-medium text-ink transition-all duration-200 hover:bg-rose-50 hover:text-gold-700"
              >
                {link.label}
              </a>
            ))}
            <a href="#captura" onClick={close} className="btn-primary mt-3">
              Empezar prueba
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
