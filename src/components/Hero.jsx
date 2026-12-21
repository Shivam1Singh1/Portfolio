import { useEffect } from "react";
// TODO: replace public/shiv.jpg with your own photo (same filename = zero code changes)
import photo from "/shiv.jpg";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { Mail, ArrowDown, FileText } from "lucide-react";
import Badge from "./Badge";
import Aos from "aos";
import "aos/dist/aos.css";
import profile from "../Data/profile";

const Hero = () => {
  useEffect(() => {
    Aos.init({ duration: 700, once: true });
  }, []);

  const socials = [
    { href: profile.links.github, label: "GitHub", icon: <FontAwesomeIcon icon={faGithub} className="h-5 w-5" /> },
    { href: profile.links.linkedin, label: "LinkedIn", icon: <FontAwesomeIcon icon={faLinkedinIn} className="h-5 w-5" /> },
    { href: profile.links.leetcode, label: "LeetCode", icon: <SiLeetcode className="h-5 w-5" /> },
    { href: profile.links.gfg, label: "GeeksforGeeks", icon: <SiGeeksforgeeks className="h-5 w-5" /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="h-5 w-5" /> },
  ].filter((s) => s.href);

  const fade = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col-reverse items-center gap-8 pb-16 pt-24
                 sm:gap-10 sm:pb-20 md:flex-row md:gap-8 md:pt-28 lg:gap-12"
    >
      {/* ── Text column ───────────────────────────────────────────── */}
      <div className="w-full min-w-0 md:w-7/12">
        <motion.div {...fade(0)} className="mb-4 sm:mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to new opportunities
          </span>
        </motion.div>

        <motion.p {...fade(0.05)} className="mb-2 font-mono text-xs text-accent-500 sm:text-sm dark:text-accent-400">
          Hi, I&apos;m
        </motion.p>

        <motion.h1
          {...fade(0.1)}
          className="font-display text-fluid-xl font-extrabold leading-[1.08] tracking-tight"
        >
          <span className="text-gradient">{profile.name}</span>
        </motion.h1>

        <motion.p
          {...fade(0.15)}
          className="mt-3 font-display text-fluid-md font-semibold text-muted sm:mt-4"
        >
          {profile.tagline}
          <span
            className="ml-1 inline-block w-[2px] translate-y-1 animate-blink bg-accent-500"
            style={{ height: "1em" }}
          />
        </motion.p>

        <motion.p
          {...fade(0.2)}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:mt-6 sm:text-base lg:text-lg"
        >
          {profile.summary}
        </motion.p>

        <motion.div {...fade(0.25)} className="mt-5 flex flex-wrap gap-2 sm:mt-6">
          {profile.badges.map((text) => (
            <Badge key={text} variant="secondary">
              {text}
            </Badge>
          ))}
        </motion.div>

        {/* Stat strip */}
        <motion.dl {...fade(0.3)} className="mt-6 grid max-w-lg grid-cols-3 gap-2 sm:mt-8 sm:gap-4">
          {profile.stats.map(({ value, label }) => (
            <div key={label} className="glass min-w-0 rounded-xl px-2 py-2.5 text-center xs:px-3 sm:px-4 sm:py-3 sm:text-left">
              <dt className="sr-only">{label}</dt>
              <dd className="font-display text-lg font-bold text-body sm:text-2xl">{value}</dd>
              <dd className="mt-0.5 truncate text-[10px] uppercase tracking-wider text-subtle sm:text-[11px]">
                {label}
              </dd>
            </div>
          ))}
        </motion.dl>

        <motion.div {...fade(0.35)} className="mt-6 flex flex-col gap-3 xs:flex-row xs:flex-wrap xs:items-center sm:mt-8">
          <a href={`mailto:${profile.email}`} className="btn-primary w-full xs:w-auto">
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
          {profile.links.resume && (
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost w-full xs:w-auto"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>
          )}
        </motion.div>

        <motion.div {...fade(0.4)} className="mt-6 flex flex-wrap items-center gap-2 sm:mt-8 sm:gap-3">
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
        </motion.div>
      </div>

      {/* ── Photo column ──────────────────────────────────────────── */}
      <div className="flex w-full justify-center md:w-5/12">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* glow behind the portrait */}
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-accent-500/30 via-accent2-500/25 to-accent-400/20 blur-2xl sm:-inset-6 sm:blur-3xl"
          />
          <div className="glass relative animate-float rounded-[1.75rem] p-2">
            <img
              className="h-auto w-44 rounded-[1.4rem] object-cover xs:w-52 sm:w-64 md:w-full md:max-w-[17rem] lg:max-w-[20rem]"
              src={photo}
              alt={profile.name}
            />
          </div>
        </motion.div>
      </div>

      {/* ── Scroll cue ────────────────────────────────────────────── */}
      <a
        href="#experience"
        aria-label="Scroll to experience"
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-subtle transition-colors hover:text-accent-500 lg:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;
