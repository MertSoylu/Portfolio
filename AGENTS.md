# AGENTS.md

Compact guidance for OpenCode agents on this repo.

## Commands

```bash
npm run dev        # Vite dev server port 3000
npm run build      # Production build → ./dist
npm run lint       # ESLint .js/.jsx
npm run format     # Prettier write
npm run test       # Vitest
npm run e2e        # Playwright
```

Single unit: `npx vitest run tests/unit/<file>`
Single e2e: `npx playwright test tests/e2e/<file>` (no downloaded browsers? prefix `PW_CHANNEL=chrome`)

Pre-commit: husky + lint-staged runs eslint --fix + prettier on staged files. Commit messages enforced by commitlint (Conventional Commits). `format` before commit if lint-staged errors.

## Architecture

**Stack**: React 18 SPA, React Router v6, Tailwind CSS v3. `@` → `src/`.

**Provider stack** (`src/App.jsx`, outer→inner): `ErrorBoundary` > `MotionConfig` > `DarkModeProvider` > `LanguageProvider` > `AppContent`. `Toaster` + deferred Vercel Analytics/SpeedInsights siblings.

**Routing**: Lazy pages via `lazyWithRetry()` — catches chunk load failures, does one-time sessionStorage-guarded page reload. `HomePage` (`/`) = `Hero` + lazy `About`/`Certificates`/`Projects`/`Contact` stacked with `SectionDivider`. Other routes live in the `LAZY_ROUTES` table in `src/App.jsx`: `/web`, `/android`, `/cybersecurity`, `/data-science`, `/case-study/:id`, `*`.

**Page transitions**: CSS only (`.page-enter` in `src/index.css`).

**i18n** (`src/utils/constants.js`): Turkish/English via `LanguageContext`. Add keys to both language objects.

## Projects & project details

- UI name is **“Proje detayı” / “Project details”** (`UI_COPY.projectDetails`), never “vaka incelemesi” / “case study”. The route stays `/case-study/:id` so existing links keep working.
- `src/data/projects.js` — single source for every project: card data, links, `preview` (`browser` | `phone` | `window` | `terminal`), `featured` flag. Feeds home Projects, `/web`, case study nav, SEO_META and tests. Bilingual fields are `{ tr, en }`, read via `pick(value, isTurkish)`.
- `src/data/caseStudies.js` — detail text keyed by project id (facts, problem/solution, decisions, optional `features`, `gallery`, `video`). Only imported by the case study chunk.
- `src/pages/CaseStudyPage.jsx` — one generic page for `/case-study/:id`; unknown id renders `NotFoundPage`.
- Add a project: entry in `projects.js` + entry in `caseStudies.js` + `<loc>` in `public/sitemap.xml`. SEO meta is generated automatically; `tests/unit/seo-meta.test.js` checks that both files and the sitemap stay in sync.
- Assets: `public/previews/*.webp` (cards), `public/previews/noble/` + `public/media/` (case-study only; excluded from PWA precache in `vite.config.js`).

## ReactBits Components

These are copy-pasted from [reactbits.dev](https://reactbits.dev) (not npm).

| Component     | File                                  | Notes                                                                                |
| ------------- | ------------------------------------- | ------------------------------------------------------------------------------------ |
| Aurora        | `src/components/ui/Aurora.jsx`        | WebGL (ogl) background. Config: colorStops, speed, blend, amplitude. Full-res 60fps. |
| ClickSpark    | `src/components/ui/ClickSpark.jsx`    | Canvas spark burst on click.                                                         |
| Noise         | `src/components/ui/Noise.jsx`         | Canvas grain overlay. 1024×1024, continuous RAF.                                     |
| SpotlightCard | `src/components/ui/SpotlightCard.jsx` | Spotlight radial gradient on mouse move. Used on project cards.                      |
| TiltedCard    | `src/components/ui/TiltedCard.jsx`    | 3D perspective tilt on hover. Used on certificate cards.                             |
| RotatingText  | `src/components/RotatingText.jsx`     | Auto-cycling text animation (framer-motion). Used in Hero for roles.                 |
| ShinyText     | `src/components/ui/ShinyText.jsx`     | CSS gradient shimmer. Used in SectionHeader eyebrows.                                |
| ASCIIText     | `src/components/ui/ASCIIText.jsx`     | Canvas→ASCII pixel rendering. Used in Hero for name.                                 |
| GradientText  | `src/components/ui/GradientText.jsx`  | Animated gradient text via motion value. Used in Hero CTA button.                    |
| LogoLoop      | `src/components/ui/LogoLoop.jsx`      | RAF-driven infinite logo marquee. Used below Projects.                               |
| Magnet        | `src/components/ui/Magnet.jsx`        | Mouse-track translate3d pull. Used on navbar links.                                  |

**Performance-sensitive**: `Aurora` (WebGL 60fps, full viewport), `Noise` (canvas 60fps, 1024px). Both run continuous RAF loops. Be mindful when adding features.

## Pitfalls

- `DarkModeContext` toggles `dark` class on root div. Affects Tailwind `dark:` selectors.
- Security headers live only in `vercel.json`. A new external origin (script, image, API) must be allowed in its CSP.
- `overflow-x: hidden` belongs on `body` only. On `html` or `#root` it creates extra scroll containers and breaks `position: sticky`, the mobile menu scroll lock and `view()` animations.
- Read and write browser storage through `src/utils/storage.js`; direct access throws when the visitor blocks site data. `@emailjs/browser` touches storage while loading, so it is imported dynamically and kept out of `vendor-common`.
- Vite chunk splitting in `vite.config.js` hardcodes vendor bundles. `chunkSizeWarningLimit: 600` kB.
- GSAP files remain bundled (`vendor-gsap` chunk) but no components currently use it.
- Route transition edits: `.page-enter` in `src/index.css`.
