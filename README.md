# Portfolio

A personal developer portfolio — hero, skills, experience timeline, projects and contact — built as a single-page React application with a data-driven content layer.

All personal content lives in two data files, so the site can be re-skinned for someone else without touching a component.

---

## Features

- **Single-page layout** with navbar, hero, skills, experience timeline, projects and footer.
- **Content separated from presentation** — `src/Data/profile.js` and `src/Data/ProjectData.js` hold every name, link and description.
- **Graceful empty links** — any link left as `""` is simply not rendered, so unused social icons disappear rather than breaking.
- **Light / dark theme** via a `useTheme` hook and a `ThemeToggle` control.
- **Scroll-reveal animations** using AOS, plus motion effects via Framer Motion.
- **Animated background** — a masked CSS grid and drifting colour orbs rendered behind fixed layers.
- **Dynamic document title** derived from the profile name and role.
- **Project carousel** support through `react-slick`.
- **Analytics** through `@vercel/analytics`.

---

## Technology stack

| Layer | Technology |
|---|---|
| Framework | React 18 (`react`, `react-dom`) |
| Build tool | Vite 5 with `@vitejs/plugin-react` |
| Styling | Tailwind CSS with PostCSS + Autoprefixer, plus `App.css` for custom properties |
| Animation | `framer-motion`, `aos` |
| Carousel | `react-slick` + `slick-carousel` |
| Icons | `lucide-react`, `react-icons`, FontAwesome (`@fortawesome/react-fontawesome`, `free-brands-svg-icons`, `fontawesome-svg-core`) |
| Routing | `react-router-dom` (installed) |
| Analytics | `@vercel/analytics` |
| Linting | ESLint with `eslint-plugin-react`, `react-hooks`, `react-refresh` |
| Language | JavaScript (ES2020+, JSX) |

Unlike the other Create React App projects in this repository, Tailwind works here because Vite reads `postcss.config.js` directly.

---

## Project structure

```
Portfolio/
├── index.html                 Vite entry document
├── vite.config.js
├── tailwind.config.js         Theme extension (custom accent colours, animations)
├── postcss.config.js          Tailwind + Autoprefixer pipeline
└── src/
    ├── main.jsx               Mounts <App>
    ├── App.jsx                Background layers + section composition
    ├── App.css                CSS custom properties consumed by Tailwind utilities
    ├── Data/
    │   ├── profile.js         Name, role, tagline, links, skills, experience
    │   └── ProjectData.js     Project cards
    ├── hooks/
    │   └── useTheme.js        Theme state and toggling
    └── components/
        ├── Navbar.jsx         Top navigation
        ├── Hero.jsx           Intro banner  (Hero_copy.jsx is an alternate draft)
        ├── Skills.jsx         Grid of SkillCard
        ├── SkillCard.jsx
        ├── experience-timeline.jsx
        ├── Projects.jsx       Grid of ProjectCard
        ├── ProjectCard.jsx
        ├── SectionHeading.jsx Shared section header
        ├── Badge.jsx          Small label primitive
        ├── Button.jsx         Shared button primitive
        ├── ThemeToggle.jsx    Light/dark switch
        └── Footer.jsx
```

---

## How it works

### Data-driven content

`App.jsx` imports `profile` and uses it immediately to set the document title:

```js
document.title = `${profile.name} | ${profile.role}`;
AOS.init({ duration: 700, once: true, offset: 60 });
```

Components read from the same data modules, so editing `src/Data/profile.js` updates the hero, skills, experience and footer together.

### Theming

`useTheme()` returns `{ isDark, toggleTheme }`. Tailwind's `dark:` variants and the CSS custom properties in `App.css` (`--grid-line`, accent colours) respond to the theme, which is why the background grid and orbs change intensity between modes.

### Background layers

A fixed, `pointer-events-none` container at `-z-10` holds a radial-masked grid and three blurred colour orbs with staggered `animation-delay` values, producing slow drifting motion that never interferes with interaction or scrolling.

---

## Installation

Node.js 18 or newer is recommended.

```bash
cd Portfolio
npm install
```

---

## Running the application

```bash
npm run dev      # Vite dev server, http://localhost:5173
npm run build    # production bundle into dist/
npm run preview  # serve the built bundle
npm run lint     # ESLint, zero-warning policy
```

---

## Making it your own

1. Edit `src/Data/profile.js` — name, role, tagline, social links, skills and experience.
2. Edit `src/Data/ProjectData.js` — one entry per project card.
3. Replace images in `public/` and `src/assets/`.
4. Adjust accent colours in `tailwind.config.js` and the custom properties in `src/App.css`.

Leave any link you don't want as an empty string; it will not be rendered.
