import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react'
import SectionHeading from './SectionHeading'

const experiences = [
  {
    title: "Software Developer",
    company: "Micro Crispr Pvt. Ltd.",
    duration: "2026 - Present",
    type: "Full-time",
    location: "On-site",
    current: true,
    points: [
      "Built an eLab application on Frappe/ERPNext — available as both a website and an app — to create, store and track experiments and templates digitally, with instant search and a full audit trail.",
      "Developed an HRMS Android app with Vue.js on Frappe REST APIs, letting 700+ employees handle attendance, leave and approvals from their phones.",
      "Integrated Zoho Cliq with ERPNext over REST APIs and webhooks, sending real-time approval notifications to team channels and removing manual follow-ups.",
      "Customized ERPNext modules across Manufacturing, Stock, HRMS and Asset Management — turning requirements into custom doctypes, workflows and server-side logic.",
    ],
    stack: ["Python", "JavaScript", "Vue.js", "Frappe", "ERPNext", "MariaDB", "Docker", "Linux"],
  },
  {
    title: "SDE Intern - Backend",
    company: "BasketHunt Pvt. Ltd.",
    duration: "Apr 2025 - Aug 2025",
    type: "Internship",
    location: "Remote",
    points: [
      "Built Node.js/Express REST APIs for an e-commerce platform, including bulk product upload to the warehouse, product deletion and other inventory operations — replacing slow one-by-one entry.",
      "Worked with the team on efficient MongoDB handling and integration of backend modules, keeping inventory data consistent.",
    ],
    stack: ["Node.js", "Express.js", "MongoDB", "GitHub", "Postman"],
  },
  {
    title: "MERN Intern",
    company: "FreeEscape",
    duration: "Jul 2024 - Nov 2024",
    type: "Internship",
    location: "Remote",
    points: [
      "Built responsive React.js UIs for the IIIT Kalyani Placement Portal and multiple event sites, including the Status Code 0 hackathon website.",
      "Performed manual testing for UI responsiveness, input validation and defect identification across modules.",
    ],
    stack: ["React.js", "GitHub", "Manual Testing"],
  },
  {
    title: "Bachelor of Technology, Computer Science and Engineering",
    company: "Indian Institute of Information Technology, Kalyani",
    duration: "2025",
    type: "Education",
    location: "Kalyani, West Bengal, India",
    points: [
      "Coursework: Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, Software Engineering, Artificial Intelligence, Machine Learning, Deep Learning, Natural Language Processing, Cryptography and Network Security, Formal Languages and Automata Theory, Compiler Design, Computer Organization and Architecture, Theory of Computation, Discrete Mathematics, Probability and Statistics, Software Testing.",
    ],
    stack: [],
  },
]

export function ExperienceTimeline() {
  return (
    <section id="experience" className="py-16 sm:py-20">
      <SectionHeading
        eyebrow="Career"
        title="Professional Journey"
        subtitle="Where I've worked, and what I actually shipped there."
      />

      <div className="relative">
        {/*
          Rail sits on the left up to lg, then centres. Cards only alternate
          from lg up — at md they'd be ~330px wide and the text would choke.
        */}
        <div className="absolute left-[9px] top-2 h-full w-px bg-gradient-to-b from-accent-500/60 via-line to-transparent lg:left-1/2 lg:-translate-x-1/2" />

        {experiences.map((item, index) => {
          const isEducation = item.type === 'Education'
          const Icon = isEducation ? GraduationCap : Briefcase
          const left = index % 2 === 0

          return (
            <div
              key={item.company}
              className={`relative mb-8 pl-8 sm:pl-10 sm:mb-10 lg:flex lg:pl-0 ${
                left ? 'lg:justify-start' : 'lg:justify-end'
              }`}
            >
              {/* Node */}
              <span
                className={`absolute left-0 top-5 z-10 grid h-5 w-5 place-items-center rounded-full border-2 border-canvas sm:top-6 lg:left-1/2 lg:-translate-x-1/2 ${
                  item.current ? 'bg-emerald-500' : 'bg-accent-500'
                }`}
              >
                {item.current && (
                  <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                )}
              </span>

              <div className={`min-w-0 lg:w-[47%] ${left ? 'lg:pr-2' : 'lg:pl-2'}`}>
                <article
                  data-aos="fade-up"
                  data-aos-duration="600"
                  className="glass glass-hover rounded-2xl p-4 sm:p-6"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-accent-400/40 bg-accent-500/15 px-2.5 py-1 text-[11px] font-semibold text-accent-700 sm:px-3 sm:text-xs dark:text-accent-200">
                      {item.type}
                    </span>
                    {item.current && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 sm:px-3 sm:text-xs dark:text-emerald-300">
                        Current
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-subtle sm:ml-auto sm:text-xs">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-body sm:text-lg">{item.title}</h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className="inline-flex items-center gap-1.5 font-medium text-accent-600 dark:text-accent-300">
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-subtle">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {item.location}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-muted sm:text-sm">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent-500" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {item.stack.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                      {item.stack.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
