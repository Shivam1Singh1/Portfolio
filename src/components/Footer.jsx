import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedinIn } from '@fortawesome/free-brands-svg-icons'
import { SiLeetcode, SiGeeksforgeeks } from 'react-icons/si'
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react'
import profile from '../Data/profile'

const Footer = () => {
  const socials = [
    { href: profile.links.github, label: 'GitHub', icon: <FontAwesomeIcon icon={faGithub} className="h-5 w-5" /> },
    { href: profile.links.linkedin, label: 'LinkedIn', icon: <FontAwesomeIcon icon={faLinkedinIn} className="h-5 w-5" /> },
    { href: profile.links.leetcode, label: 'LeetCode', icon: <SiLeetcode className="h-5 w-5" /> },
    { href: profile.links.gfg, label: 'GeeksforGeeks', icon: <SiGeeksforgeeks className="h-5 w-5" /> },
  ].filter((s) => s.href)

  return (
    <footer id="contact" className="py-16 sm:py-20">
      {/* Contact CTA */}
      <div
        data-aos="fade-up"
        data-aos-duration="600"
        className="glass relative overflow-hidden rounded-3xl px-4 py-10 text-center sm:px-12 sm:py-14"
      >
        <div
          aria-hidden="true"
          className="absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-accent-500/25 blur-[100px] sm:h-64 sm:w-64"
        />
        <div className="relative">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-500 sm:text-xs dark:text-accent-400">
            Get in touch
          </p>
          <h2 className="font-display text-fluid-lg font-bold text-body">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
            I&apos;m open to backend and full-stack roles, and happy to talk about Frappe/ERPNext
            work. The fastest way to reach me is email.
          </p>

          <div className="mx-auto mt-7 flex max-w-md flex-col items-stretch gap-3 xs:max-w-none xs:flex-row xs:flex-wrap xs:items-center xs:justify-center sm:mt-8">
            <a href={`mailto:${profile.email}`} className="btn-primary min-w-0">
              <Mail className="h-4 w-4 shrink-0" />
              <span className="truncate">{profile.email}</span>
            </a>
            {profile.phone && (
              <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className="btn-ghost">
                <Phone className="h-4 w-4 shrink-0" />
                {profile.phone}
              </a>
            )}
          </div>

          {socials.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-3">
              {socials.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-btn"
                >
                  {icon}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-center sm:mt-10 sm:flex-row sm:gap-4 sm:pt-8 sm:text-left">
        <p className="text-xs text-subtle sm:text-sm">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5 text-xs text-subtle sm:text-sm">
          <MapPin className="h-3.5 w-3.5" />
          {profile.location}
        </p>
        <a
          href="#home"
          className="inline-flex items-center gap-1.5 text-xs text-subtle transition-colors hover:text-accent-500 sm:text-sm"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
