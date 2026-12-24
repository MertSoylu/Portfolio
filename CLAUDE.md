# CLAUDE.md

React 18 SPA portfolio. React Router v6, Tailwind CSS v3. `@` → `src/`.

## Commands

```bash
npm run dev        # Vite dev server port 3000
npm run build      # Production build
npm run lint       # ESLint .js/.jsx
npm run format     # Prettier write
npm run test       # Vitest
npm run e2e        # Playwright
```

Single unit: `npx vitest run tests/unit/<file>`
Single e2e: `npx playwright test tests/e2e/<file>` (no downloaded browsers? prefix `PW_CHANNEL=chrome`)

Pre-commit: husky + lint-staged runs eslint --fix + prettier on staged. commitlint enforces Conventional Commits.

## Architecture

**Provider stack** (`src/App.jsx`, outer→inner): `ErrorBoundary` > `DarkModeProvider` > `LanguageProvider` > `AppContent`. `Toaster` + deferred Vercel Analytics/SpeedInsights siblings.

- `DarkModeContext` — `isDark` + toggle; `.dark` class on root div
- `LanguageContext` — `useLanguage()` returns `{ language, isTurkish, toggleLanguage }`; persists to localStorage, sets `<html lang>`. Strings in `src/utils/constants.js`

**Routing**: Lazy pages via `lazyWithRetry()` — catches chunk load failures, does one-time sessionStorage-guarded page reload. `HomePage` (`/`) = `Hero` + lazy `About`/`Certificates`/`Projects`/`Contact` stacked with `SectionDivider`. Other routes live in the `LAZY_ROUTES` table in `src/App.jsx`: `/web`, `/android`, `/cybersecurity`, `/data-science`, `/case-study/:id`, `*`.

**Scrolling** (`ScrollManager` in `src/App.jsx`): `/#section` waits until the lazy section exists, back/forward returns to the saved position, everything else (including a reload) starts at the top.

**Inner pages**: `/web`, `/android`, `/cybersecurity`, `/data-science` share `SpecialtyPageLayout` + `DetailSection`; lists use `InfoGrid` / `NumberedList`; every inner page ends with `InternshipCta`. Same language as the home page: mono `~/kicker`, title with accent dot, hairlines instead of nested cards. The route fallback (`LoadingSpinner`) must fill the screen, otherwise the footer shifts (CLS).

**Homepage sections** (order): Hero (real product screenshots + facts strip) → Projects (featured wide card + 3-col grid) → About (education, skills, area links) → OpenSource (contribution chart + repo list) → Certificates → Contact. Facts, education and skills in `src/utils/constants.js` come from the CV (`public/cv.pdf`).

**Motion**: CSS only. `Reveal` and `.page-enter` move content but never hide it (see `index.css`). No route imports Framer Motion; only unused components in `src/components/ui/` still reference it, so it is not in the build.

## Projects & project details

- UI name is **“Proje detayı” / “Project details”** (`UI_COPY.projectDetails`), never “vaka incelemesi” / “case study”. The route stays `/case-study/:id` so existing links keep working.
- `src/data/projects.js` — single source for every project: card data, links, `preview` (`browser` | `phone` | `window` | `terminal`), `featured` flag. Feeds home Projects, `/web`, case study nav, SEO_META and tests. Bilingual fields are `{ tr, en }`, read via `pick(value, isTurkish)`.
- `src/data/caseStudies.js` — detail text keyed by project id (facts, problem/solution, decisions, optional `features`, `gallery`, `video`). Only imported by the case study chunk.
- `src/pages/CaseStudyPage.jsx` — one generic page for `/case-study/:id`; unknown id renders `NotFoundPage`.
- Add a project: entry in `projects.js` + entry in `caseStudies.js` + `<loc>` in `public/sitemap.xml`. SEO meta is generated automatically; `tests/unit/seo-meta.test.js` checks that both files and the sitemap stay in sync.
- Assets: `public/previews/*.webp` (cards), `public/previews/noble/` + `public/media/` (case-study only; excluded from PWA precache in `vite.config.js`).

## Data

`src/utils/githubApi.js`: GitHub REST via native `fetch`. Stale-while-revalidate — `fetchGitHubRepos` returns cached repos immediately, revalidates in background and announces changes through `onReposUpdate`. Rate limiting (10 req/min) + 403/429 cooldown. Caches in memory + sessionStorage. Env: `VITE_GITHUB_USERNAME` (default `MertSoylu`), optional `VITE_GITHUB_TOKEN`.

## Pitfalls

- `DarkModeContext` toggles `dark` class on root div. Affects Tailwind `dark:` selectors.
- Security headers live only in `vercel.json`. A new external origin (script, image, API) must be allowed in its CSP.
- `overflow-x: hidden` belongs on `body` only. On `html` or `#root` it creates extra scroll containers and breaks `position: sticky`, the mobile menu scroll lock and `view()` animations.
- Read and write browser storage through `src/utils/storage.js`; direct access throws when the visitor blocks site data. `@emailjs/browser` touches storage while loading, so it is imported dynamically and kept out of `vendor-common`.
- Vite chunk splitting in `vite.config.js` hardcodes vendor bundles. `chunkSizeWarningLimit: 600` kB.
