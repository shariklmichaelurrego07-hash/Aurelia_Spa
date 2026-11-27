import { useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react"

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80"

export default function Hero() {
  const [email, setEmail] = useState("")
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSent(true)
  }

  return (
    <section
      id="rituales"
      className="relative scroll-mt-24 overflow-hidden px-6 py-16 pt-20 md:pt-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-[-6rem] h-[28rem] w-[28rem] rounded-full bg-mist/70 blur-3xl" />
        <div className="absolute -right-20 bottom-[-8rem] h-[30rem] w-[30rem] rounded-full bg-rose-100/80 blur-3xl" />
      </div>

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-700">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Experiencia insignia
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            El arte de{" "}
            <span className="text-gold-700">detener el tiempo</span>, en cada
            sesión.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            Rituales de spa diseñados a medida con piedras calientes, aceites
            botánicos y silencio guiado.
            <br className="hidden sm:block" /> Un refugio de alta gama a 20
            minutos de la ciudad.
          </p>

          <form
            id="captura"
            onSubmit={handleSubmit}
            className="mt-8 flex max-w-lg scroll-mt-28 flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="email" className="sr-only">
              Tu correo electrónico
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                setSent(false)
              }}
              placeholder="tu@correo.com"
              className="min-w-0 flex-1 rounded-xl border border-rose-200 bg-white px-4 py-3 text-sm text-ink shadow-sm outline-none transition-all duration-200 placeholder:text-[#7A6A72] focus:border-gold-600 focus:ring-2 focus:ring-gold-200"
            />
            <button type="submit" className="btn-primary shrink-0">
              Reservar mi sesión
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm">
            {sent ? (
              <span className="inline-flex items-center gap-2 font-medium text-gold-700">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Listo, {email}. Te confirmamos en menos de 24 h.
              </span>
            ) : (
              <span className="text-muted">
                Sin spam. Solo calma y una confirmación personalizada.
              </span>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="flex text-gold-600" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3.5 w-3.5 fill-current" />
                ))}
              </span>
              <strong className="text-ink">4.9/5</strong> en 2.400+ sesiones
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-4 w-4 text-gold-700" aria-hidden="true" />
              90 min de experiencia
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck
                className="h-4 w-4 text-gold-700"
                aria-hidden="true"
              />
              Cancelación flexible
            </span>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:120ms]">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[1.75rem] bg-gradient-to-br from-rose-200/60 via-transparent to-mist/70 blur-xl"
          />
          <div className="relative overflow-hidden rounded-xl border border-white bg-white p-2 shadow-soft">
            <img
              src={HERO_IMAGE}
              alt="Sala de spa de lujo con piedras calientes y luz ambiental"
              className="h-[26rem] w-full rounded-xl object-cover sm:h-[32rem]"
              loading="eager"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-xl bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-700">
                  Ritual insignia
                </p>
                <p className="font-display text-sm font-bold text-ink">
                  Piedras calientes &amp; aroma
                </p>
              </div>
              <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                90 min
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
