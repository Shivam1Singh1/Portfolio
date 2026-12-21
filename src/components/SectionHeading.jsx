// Shared heading so every section lines up: small mono eyebrow, display title,
// muted subtitle, and a short gradient rule underneath.
export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 sm:mb-10" data-aos="fade-up" data-aos-duration="600">
      {eyebrow && (
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-500 sm:text-xs dark:text-accent-400">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-fluid-lg font-bold text-body">{title}</h2>
      {subtitle && <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">{subtitle}</p>}
      <div className="mt-4 h-px w-20 bg-gradient-to-r from-accent-500 to-transparent sm:w-24" />
    </div>
  )
}
