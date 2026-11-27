import { Mail, MapPin } from "lucide-react"
import { legalLinks, pricing, socialLinks } from "../data/content"
import Brand from "./Brand"

export default function Footer() {
  return (
    <footer className="border-t border-rose-100 bg-white/60">
      <div className="container-page py-16">
        <div
          id="precios"
          className="scroll-mt-24 rounded-xl border border-gold-200 bg-gradient-to-r from-rose-50 via-white to-mist/60 p-6 shadow-sm"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
                Membresías
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-ink">
                Un ritual, todas las semanas.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {pricing.map((plan) => (
                <div
                  key={plan.name}
                  className="rounded-xl bg-white px-5 py-3 shadow-sm"
                >
                  <p className="font-display text-lg font-bold text-ink">
                    {plan.price}
                  </p>
                  <p className="text-xs text-muted">
                    <span className="font-semibold text-gold-700">
                      {plan.name}
                    </span>{" "}
                    · {plan.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <Brand />
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
              Un espacio privado para desconectar, respirar y volver a ti.
              Atención personalizada en cada detalle.
            </p>
            <div className="mt-5 space-y-2 text-sm text-muted">
              <p className="flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 shrink-0 text-gold-700"
                  aria-hidden="true"
                />
                Av. Campos Elíseos 412, Polanco
              </p>
              <p className="flex items-center gap-2">
                <Mail
                  className="h-4 w-4 shrink-0 text-gold-700"
                  aria-hidden="true"
                />
                hola@aureliaspa.mx
              </p>
            </div>
          </div>

          <div id="legal" className="scroll-mt-24">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-ink">
              Enlaces legales
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="transition-all duration-200 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-ink">
              Redes
            </h3>
            <div className="mt-4 flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-rose-100 bg-white text-gold-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-200 hover:bg-gold-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-700"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs leading-5 text-muted">
              © 2026 Aurelia Spa. Todos los derechos reservados. Hecho con
              calma en Ciudad de México.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
