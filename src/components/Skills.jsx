import SectionHeading from './SectionHeading'
import SkillCard from './SkillCard'

import javascript from "../assets/skills/javascript.svg"
import linux from "../assets/skills/linux.svg"
import python from "../assets/skills/python.svg"
import react from "../assets/skills/react.svg"
import tailwind from "../assets/skills/tailwind.svg"
import docker from "../assets/skills/docker.svg"
import git from "../assets/skills/git.svg"
import express from "../assets/skills/express.svg"
import nodejs from "../assets/skills/nodejs.svg"
import mongodb from "../assets/skills/mongodb.svg"

// No local SVG exists for these, so they come from react-icons instead.
import { SiVuedotjs, SiMysql, SiPostman } from "react-icons/si"

const marqueeSkills = [
  { name: "Python", img: python },
  { name: "JavaScript", img: javascript },
  { name: "Node.js", img: nodejs },
  { name: "Express", img: express },
  { name: "React", img: react },
  { name: "Vue", Icon: SiVuedotjs, color: "text-[#41B883]" },
  { name: "Tailwind", img: tailwind },
  { name: "MongoDB", img: mongodb },
  { name: "MySQL", Icon: SiMysql, color: "text-[#4479A1]" },
  { name: "Docker", img: docker },
  { name: "Git", img: git },
  // The Linux penguin is mostly black, so it needs a light backing in light mode
  { name: "Linux", img: linux },
  { name: "Postman", Icon: SiPostman, color: "text-[#FF6C37]" },
]

// Mirrors the "Skills" block of the profile README.
// `blurb` is optional — a card without one just renders its chips.
const categories = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "C", "C++", "SQL"],
  },
  {
    title: "Backend",
    items: ["Frappe", "ERPNext", "Node.js", "Express.js"],
    blurbLabel: "What I build with it",
    blurb:
      "RESTful API design and development · authentication and role-based access control · custom business logic · server-side scripting · database-driven applications · background jobs and task scheduling · caching and performance optimization · webhooks and event-driven workflows · third-party service and payment integrations · file handling and data import/export · automated emails and notifications · reporting and analytics · error handling, logging and debugging · scalable and maintainable service architecture",
  },
  {
    title: "Frontend",
    items: ["React.js", "Vue.js", "Tailwind CSS", "Bootstrap"],
    blurbLabel: "What I build with it",
    blurb:
      "responsive, mobile-first user interfaces · reusable component-based architecture · single-page applications · client-side routing · local and global state management · REST API consumption with loading and error states · dynamic forms and input validation · authentication flows and protected routes · interactive dashboards and data tables · cross-browser compatibility · accessibility best practices · performance optimization with lazy loading and code splitting · clean, consistent and intuitive user experiences",
  },
  {
    title: "Databases",
    items: ["MariaDB", "MySQL", "MongoDB"],
    blurbLabel: "What I do with it",
    blurb:
      "schema design and normalization · writing and optimizing complex queries · joins, subqueries and aggregations · indexing and query performance tuning · relational and document data modelling · defining relationships and constraints · transactions and data integrity · aggregation pipelines · data migration and transformation · backup and restoration · designing efficient data access for scalable applications",
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "Linux", "Docker", "Postman", "JIRA", "VS Code"],
    blurbLabel: "What I use it for",
    blurb:
      "version control with structured branching workflows · pull requests and code reviews · containerized development and consistent environments · API testing, documentation and debugging · issue tracking and sprint management · working on Linux servers and the command line · shell scripting for routine tasks · deployment and server configuration · log monitoring and troubleshooting · collaborating effectively within development teams",
  },
]

export const Skills = () => {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Toolkit"
        title="Skills & Technologies"
        subtitle="The stack I reach for day to day, from API layer down to the database."
      />

      {/* Infinite marquee — the list is rendered twice so the loop is seamless */}
      <div className="mask-fade-x relative mb-10 overflow-hidden py-2 sm:mb-12">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused] sm:gap-4">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
            <SkillCard key={`${skill.name}-${i}`} {...skill} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {categories.map(({ title, items, blurb, blurbLabel }, i) => (
          <div
            key={title}
            data-aos="fade-up"
            data-aos-duration="600"
            data-aos-delay={i * 50}
            className="glass glass-hover rounded-2xl p-4 sm:p-5"
          >
            <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-wider text-accent-600 sm:text-sm dark:text-accent-300">
              {title}
            </h3>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
            {blurb && (
              <p className="mt-3 border-t border-line pt-3 text-[13px] leading-relaxed text-muted">
                <span className="font-semibold text-body">{blurbLabel}:</span> {blurb}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
