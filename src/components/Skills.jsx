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

// Mirrors the "Technical Skills" block of the resume.
const categories = [
  { title: "Languages", items: ["Python", "JavaScript", "C", "C++", "SQL"] },
  { title: "Frameworks", items: ["Frappe", "ERPNext", "HRMS", "Node.js", "Express.js"] },
  { title: "Frontend", items: ["React.js", "Vue.js", "Tailwind CSS", "Bootstrap"] },
  { title: "Databases", items: ["MariaDB", "MySQL", "MongoDB"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "Linux", "Docker", "Postman", "JIRA", "VS Code"] },
  { title: "Core CS", items: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems"] },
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
        {categories.map(({ title, items }, i) => (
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
          </div>
        ))}
      </div>
    </section>
  )
}
