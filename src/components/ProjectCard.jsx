import { Github, ExternalLink } from 'lucide-react'

function ProjectCard({ name, desc, stack = [], year, github_link, deployed_link, img, index = 0 }) {
  const hasLinks = Boolean(github_link || deployed_link)

  return (
    <article
      data-aos="fade-up"
      data-aos-duration="600"
      data-aos-delay={index * 70}
      className="glass glass-hover group relative flex flex-col overflow-hidden rounded-2xl"
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        {/* Scrim so the cover blends into the card in both themes */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
        {year && (
          <span className="absolute right-3 top-3 rounded-full border border-line bg-canvas/80 px-2.5 py-1 font-mono text-[10px] text-muted backdrop-blur sm:px-3 sm:text-[11px]">
            {year}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex grow flex-col p-4 sm:p-6">
        <h3 className="font-display text-lg font-bold text-body transition-colors group-hover:text-accent-600 sm:text-xl dark:group-hover:text-accent-300">
          {name}
        </h3>
        <p className="mt-2 grow text-[13px] leading-relaxed text-muted sm:text-sm">{desc}</p>

        {stack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
            {stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        )}

        {hasLinks && (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5 sm:gap-3">
            {github_link && (
              <a
                href={github_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line bg-surface2/60 px-3 py-1.5 text-sm font-medium text-muted transition-colors hover:border-accent-400/50 hover:text-body"
              >
                <Github className="h-4 w-4" />
                Code
              </a>
            )}
            {deployed_link && (
              <a
                href={deployed_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-accent-400/40 bg-accent-500/15 px-3 py-1.5 text-sm font-medium text-accent-700 transition-colors hover:bg-accent-500/25 dark:text-accent-200 dark:hover:text-white"
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
