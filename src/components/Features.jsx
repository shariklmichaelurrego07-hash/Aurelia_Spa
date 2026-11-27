import { features } from "../data/content"

export default function Features() {
  return (
    <section
      id="experiencias"
      className="scroll-mt-24 px-6 py-16"
      aria-labelledby="experiencias-title"
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-700">
            Experiencias
          </p>
          <h2
            id="experiencias-title"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Tres caminos hacia tu calma
          </h2>
          <p className="mt-4 text-muted">
            Cada ritual se ajusta a tu energía del día. Elige uno o combínalos
            en una experiencia completa.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, title, description, meta }, index) => (
            <article
              key={title}
              className="card-surface animate-fade-up group hover:-translate-y-1 hover:border-gold-200 hover:shadow-soft"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-rose-100 text-gold-700 transition-all duration-200 group-hover:bg-gold-100">
                  <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-canvas px-3 py-1 text-xs font-medium text-muted">
                  {meta}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold text-ink">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">{description}</p>

              <div className="mt-6 h-px w-full bg-gradient-to-r from-gold-200 via-rose-100 to-transparent" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
