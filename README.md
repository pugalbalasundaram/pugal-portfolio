# Pugal B – Portfolio (Next.js 14, TypeScript)

Stack: Next.js App Router, React 18, TypeScript, Framer Motion, React Three Fiber (+ drei), three.js, Lucide icons. Styling is plain global CSS (`src/app/globals.css`).

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Update content (no component edits needed)
| What | Where |
|---|---|
| Name, tagline, roles, intro, About text, contact links | `src/data/personal.ts` |
| Education | `src/data/education.ts` |
| Skill categories (6) | `src/data/skills.ts` |
| Projects, repo links, optional `live` demo URL | `src/data/projects.ts` |
| Experience | `src/data/experience.ts` |
| Beyond Technology (6 items) | `src/data/achievements.ts` |
| Portrait (transparent WebP) | `public/profile.webp` |
| **Resume** | add `public/resume.pdf` to enable the button |
| SEO / Open Graph | `src/app/layout.tsx` |

## Structure
```
src/components/ui        Reveal, SplitText, MagneticButton, Counter, Timeline, Tilt, VisualFrame, Section
src/components/layout    Navbar, Loader, CursorGlow, Footer
src/components/hero      Hero, Portrait, HeroScene (React Three Fiber)
src/components/sections  About, Education, Skills, Projects, Experience, Beyond, Contact
src/components/skills    SkillCategory      src/components/projects  ProjectShowcase
src/components/beyond    AchievementCard    src/components/visuals   16 SVG illustration components
```

## Deploy to Vercel
Push to GitHub, then **Add New → Project**, import the repo and click **Deploy**. No settings needed.
