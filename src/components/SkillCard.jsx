// One tile in the skills marquee. Takes either a local SVG (`img`) or a
// react-icons component (`Icon`), never both.
export default function SkillCard({ name, img, Icon, color }) {
  return (
    <div
      className="glass glass-hover flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-1.5
                 rounded-2xl sm:h-28 sm:w-28 sm:gap-2"
    >
      {img ? (
        <img src={img} className="h-8 w-8 object-contain sm:h-10 sm:w-10" alt={name} loading="lazy" />
      ) : (
        <Icon className={`h-8 w-8 sm:h-10 sm:w-10 ${color || "text-muted"}`} aria-label={name} />
      )}
      <p className="text-[11px] font-medium text-muted sm:text-xs">{name}</p>
    </div>
  )
}
