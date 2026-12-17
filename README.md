# Utkarsh Gayguwal — Portfolio

React + Vite + Tailwind CSS. Responsive, with light/dark mode (toggle top-right, remembers your choice, follows system theme on first visit).

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content
**All content is in `src/data/data.js`**: personal info, socials, nav links, about, stats, skills, experience, projects, education, certifications, contact. Add or remove items there; components render whatever is in the arrays.

- Photo: `public/profile.jpg`
- Resumes (download buttons): `public/resumes/`
- Project card colour: the `accent` field (any Tailwind gradient, e.g. `from-sky-500 to-indigo-600`)
- Project filter: `type: "client"` or `type: "personal"`
- Brand colour: `brand` palette in `tailwind.config.js`

## Structure
```
src/
  data/data.js          ← single source of content
  hooks/                useTheme, useActiveSection, useTypewriter
  components/           Navbar, ThemeToggle, Hero, About, Skills, Experience,
                        Projects, ProjectCard, Education, Contact, Footer,
                        Section, Reveal, Icon, SocialLinks
```

## Deploy
Push to GitHub, then import the repo on Vercel (framework: Vite). No backend needed.
