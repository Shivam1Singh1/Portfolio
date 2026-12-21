import ProjectCard from './ProjectCard'
import ProjectData from '../Data/ProjectData.js'
import SectionHeading from './SectionHeading'
import profile from '../Data/profile'
import { ArrowUpRight } from 'lucide-react'

const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Work"
        title="Featured Projects"
        subtitle="Things I built end to end — from schema and API design through to the UI."
      />

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        {ProjectData.map((project, i) => (
          <ProjectCard key={project.name} index={i} {...project} />
        ))}
      </div>

      {profile.links.github && (
        <div className="mt-8 text-center sm:mt-10">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            See more on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </section>
  )
}

export default Projects
