export default function Brand({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="grid h-10 w-10 place-items-center rounded-xl bg-gold-700 font-display text-lg font-bold text-white shadow-sm"
        aria-hidden="true"
      >
        A
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold tracking-[0.18em] text-ink">
          AURELIA
        </span>
        {!compact && (
          <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-700">
            Spa &amp; Wellness
          </span>
        )}
      </span>
    </div>
  )
}
