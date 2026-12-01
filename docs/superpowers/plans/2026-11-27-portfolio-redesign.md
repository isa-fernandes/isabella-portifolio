# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reshape Isabella Fernandes's portfolio to match the approved editorial reference, feature the three selected projects, expose the full catalogue, and support Portuguese, English, and Korean.

**Architecture:** Keep the existing React/Vite/React Router structure and evolve its reusable components. Add a lightweight locale context and per-locale messages without a new dependency, retain project records as data, and add a dedicated `/projetos` route. Use original local illustrations when no owner-provided images exist.

**Tech Stack:** React 18, Vite 5, React Router 7, CSS, Node.js built-in test runner (`node:test`).

**Spec:** [2026-11-27-portfolio-redesign-design.md](../specs/2026-11-27-portfolio-redesign-design.md)

**Progress log:** [2026-11-27-portfolio-redesign-progress.md](./2026-11-27-portfolio-redesign-progress.md)

## Global Constraints

- Keep static hosting compatibility with GitHub Pages and the configured Vite base path.
- No new dependency is required for localization.
- Preserve the existing theme persistence, project data-driven rendering, Fogo Cruzado chart, and experience route.
- Treat all decorative images as non-essential to content and provide empty alternative text or `aria-hidden` where appropriate.
- The supported locale codes are `pt`, `en`, and `ko`; the visible selector labels are PT, EN, and KR.
- Do not invent project links, metrics, or claims. Confirm missing GNN/wearables details with the owner before publishing.
- Use owner-provided project/hero imagery if available; otherwise create original illustrations.

## Review Focus

- Missing or unsupported saved locale: it must fall back to Portuguese and leave the app usable. **Test:** `normalizeLocale` for `null`, empty, and unknown values in Task 1.
- Locale resource drift: all user-visible message keys must exist in PT, EN, and KO. **Test:** recursively compare message-tree keys and reject empty strings in Task 1 and Task 2.
- Featured/catalogue data mismatch: the home must feature the exact three selected projects while retaining all existing records. **Test:** assert featured order and retained IDs in Task 2.
- GitHub Pages route fallback: `/projetos` must survive a direct visit and refresh below the configured base path. **Test:** direct-route and refresh check in Task 3.
- Localized Fogo Cruzado chart: changing language must translate controls and source labels without changing aggregated counts or chart interaction. **Test:** compare chart copy keys and exercise all chart tabs in Task 5.

---

## File Map

| File | Responsibility |
|---|---|
| `src/i18n/locale.js` | Supported locale codes, default locale, locale normalization |
| `src/i18n/messages.js` | Shared UI copy for PT, EN, and KO |
| `src/i18n/LocaleContext.jsx` | Locale state, persistence, document `lang`, and `useLocale()` |
| `src/components/LanguageSelector.jsx` | Accessible PT / EN / KR controls |
| `src/data/projects.js` | Stable project IDs, full catalogue metadata, and featured-project ordering |
| `src/data/experience.js` | Stable IDs and factual career data |
| `src/pages/ProjectsPage.jsx` | Full catalogue and Fogo Cruzado analysis entry |
| `src/components/SelectedProjects.jsx` | Three featured cards on the home page |
| `src/components/ProfileHighlights.jsx` | Education, interests, and location strip |
| `src/components/ResearchInterests.jsx` | Compact interest icon grid beside About |
| `src/assets/illustrations/` | Original hero, project-card, and botanical illustrations |
| `src/pages/HomePage.jsx` | Approved home-page section order |
| `src/components/Projects.jsx` | Full catalogue grid used by the Projects page |
| `src/components/ProjectCard.jsx` | Reusable localized project card |
| `src/App.css` | Editorial layout and responsive section styling |
| `src/components/Footer.jsx` | Social/contact footer with the `#contato` target |
| `README.md` | Route and content documentation |
| `docs/superpowers/plans/2026-11-27-portfolio-redesign-progress.md` | Persistent execution status and continuation instructions |
| `tests/i18n.test.js` | Locale fallback and translation-resource consistency checks |
| `tests/projects.test.js` | Featured ordering, full-catalogue membership, and localized content checks |

## Task 1: Add locale state and shared translations

**Files:**
- Create: `src/i18n/locale.js`
- Create: `src/i18n/messages.js`
- Create: `src/i18n/LocaleContext.jsx`
- Create: `src/components/LanguageSelector.jsx`
- Create: `tests/i18n.test.js`
- Modify: `src/App.css`
- Modify: `src/main.jsx`
- Modify: `src/components/Navbar.jsx`

**Interfaces:**
- Produces `SUPPORTED_LOCALES = ["pt", "en", "ko"]`, `DEFAULT_LOCALE = "pt"`, and `normalizeLocale(value) -> "pt" | "en" | "ko"` from `src/i18n/locale.js`.
- Produces `messages[locale]` with the same nested keys for each locale from `src/i18n/messages.js`.
- Produces `useLocale() -> { locale, setLocale, messages }` from `src/i18n/LocaleContext.jsx`.
- `LocaleProvider` stores the locale under `portfolio-locale`, sets `document.documentElement.lang` to the active locale, and wraps the app in `src/main.jsx`.

- [x] **Step 1: Write failing locale and message-shape tests**

Add Node built-in tests for supported locale normalization, Portuguese fallback for absent/invalid values, identical nested keys across all three locale dictionaries, and non-empty user-facing strings.

- [x] **Step 2: Run the tests and verify they fail**

Run: `node --test tests/i18n.test.js`
Expected: FAIL because the locale module and translation resources are not implemented.

- [x] **Step 3: Implement locale helpers and shared message dictionaries**

Add `normalizeLocale(value)` and resource objects keyed by `pt`, `en`, and `ko`. Keep navigation, hero, section headings, actions, About copy, contact/footer copy, and theme-control labels in these shared resources.

- [x] **Step 4: Add the locale provider and selector**

Implement `LocaleProvider` and `useLocale()`. Initialize from `localStorage`, normalize unsupported values to `pt`, persist changes under `portfolio-locale`, and update the document `lang`. Render PT / EN / KR as keyboard-accessible buttons with an announced active state. Mount the provider in `main.jsx` and use the selector in the navbar.

- [x] **Step 5: Run locale tests and the production build**

Run: `node --test tests/i18n.test.js`
Expected: PASS for fallback, supported values, complete keys, and non-empty strings.

Run: `npm run build`
Expected: Vite production build succeeds.

## Task 2: Define project catalogue data and translations

**Files:**
- Modify: `src/data/projects.js`
- Modify: `src/i18n/messages.js`
- Create: `src/assets/illustrations/project-fogo-cruzado.svg`
- Create: `src/assets/illustrations/project-pedestrian-gnn.svg`
- Create: `src/assets/illustrations/project-wearables.svg`
- Create: `src/assets/illustrations/project-korean-etl.svg`
- Create: `src/assets/illustrations/project-skincare-nlp.svg`
- Create: `tests/projects.test.js`

**Interfaces:**
- Produces `FEATURED_PROJECT_IDS` in this exact order: `["fogo-cruzado-recife", "pedestrian-tracking-gnn", "action-recognition-wearables"]`.
- Produces `projects`, a catalogue of stable records keyed by `id`, with a locally imported `image` for each record, retaining `interactiveChart` for the Fogo Cruzado record and preserving valid existing external URLs.
- Each project ID has localized `title`, `category`, `summary`, `skills`, and link labels in `messages[locale].projects.items[id]`.
- `ProjectCard({ project, content })` receives the stable project metadata and the active locale's copy.

- [x] **Step 1: Request or confirm public links and approved copy for the two research projects**

Ask the owner for repository/paper URLs and final summaries/claims for Pedestrian Tracking with GNNs and Action Recognition on Wearables. Use existing experience facts only as candidates. If a link is not confirmed, omit it instead of creating a placeholder or guessed URL.

- [x] **Step 2: Write failing catalogue tests**

Assert the featured IDs and order above, the presence of the existing `korean-etl-llm` and `skincare-sentiment` records, and a localized content record for every catalogue ID in `pt`, `en`, and `ko`.

- [x] **Step 3: Run the tests and verify they fail**

Run: `node --test tests/projects.test.js`
Expected: FAIL because the two selected research projects and featured ordering are not in the current data.

- [x] **Step 4: Add project metadata and localized copy**

Retain all existing project records and the Recife chart flag. Add the two selected research projects using only owner-confirmed links and supportable facts. Add concise PT/EN/KO titles, summaries, categories, technology tags, and available link labels. Create original local SVG cover art for the five catalogue projects and import each asset from its data record.

- [x] **Step 5: Run both data suites**

Run: `node --test tests/i18n.test.js tests/projects.test.js`
Expected: PASS; every project is present in all locale resources, and the three featured IDs match the approved order.

## Task 3: Add the full Projects destination

**Files:**
- Create: `src/pages/ProjectsPage.jsx`
- Modify: `src/App.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/Projects.jsx`
- Modify: `src/components/ProjectCard.jsx`
- Modify: `src/App.css`
- Modify: `README.md`

**Interfaces:**
- Adds React Router route `/projetos`, which renders all records in `projects`.
- The header “Projetos” link and home “Ver todos” action both navigate to `/projetos` through the existing router basename.
- `ProjectsPage` renders the complete project catalogue, the existing skills inventory, and access to `FogoCruzadoChart` outside the compact featured cards.
- `ProjectCard` renders a single project's image, localized copy, technology tags, and valid links; it does not render the chart itself.

- [x] **Step 1: Implement the Projects route and full-catalogue page**

Add `ProjectsPage.jsx`, register `/projetos` in `App.jsx`, and render every project through the reusable `ProjectCard`. Render the Fogo Cruzado chart once in a readable analysis section on the full page, outside the cards. Keep the skills inventory available on this page so it is removed from the reference-matched home without discarding existing information.

- [x] **Step 2: Point navigation and documentation at the catalogue**

Make the navbar Projects link target `/projetos`; the “Ver todos” link added with the homepage in Task 4 must use this same route. Update README route and content descriptions while preserving the existing GitHub Pages 404 redirect behavior. The homepage CTA itself remains in Task 4 and will use the route established here.

- [x] **Step 3: Build and verify direct route behavior**

Run: `npm run build`
Expected: PASS.

Run the app with `npm run dev`; open `/projetos` directly, refresh, and repeat under the configured `/isabella-portifolio/` base path in preview. Verify the complete catalogue loads and the route remains `/projetos`.

## Task 4: Rebuild the homepage around the approved layout

**Files:**
- Create: `src/components/ProfileHighlights.jsx`
- Create: `src/components/ResearchInterests.jsx`
- Create: `src/components/SelectedProjects.jsx`
- Create: original hero and botanical SVGs in `src/assets/illustrations/`
- Modify: `src/pages/HomePage.jsx`
- Modify: `src/components/Hero.jsx`
- Modify: `src/components/About.jsx`
- Modify: `src/components/Contact.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/i18n/messages.js`
- Modify: `src/App.css`
- Modify: `src/index.css`

**Interfaces:**
- `HomePage` composes `Hero`, `ProfileHighlights`, `SelectedProjects`, and the compact About/Research Interests block in the approved order.
- `ProfileHighlights` renders the UFPE master's degree, research-interest summary, and Recife location with consistent inline SVG icons.
- `SelectedProjects` renders only `FEATURED_PROJECT_IDS`.
- The global footer exposes the existing email and social links at `#contato`.

- [x] **Step 1: Recompose the homepage sections**

Update `HomePage.jsx` to match the approved order. Use the existing project-card component for the selected three. Remove the standalone skills block from the home; its content remains on `/projetos`.

- [x] **Step 2: Add original visual assets and icons**

Create local, original SVG illustrations for the hero's research/vision-computing image and the botanical branch; the project-card illustrations are created with their catalogue data in Task 2. Include the peach corner blocks and subtle detection/tracking overlays around the hero visual. Use clear, consistent line icons for education, research topics, and location. Mark purely decorative SVGs `aria-hidden="true"` and do not use the unrelated pastry image as portfolio evidence.

- [x] **Step 3: Apply the approved responsive editorial styling**

Update the relevant rules in `App.css` and `index.css` to provide the warm ivory/blush/wine palette, serif hierarchy, thin separators, three-card desktop grid, compact left-aligned About/Research content, and unobstructed tree area on the right. Remove or soften the existing page-margin/rule decorations where they conflict with the approved reference. At mobile widths, stack content and keep the tree behind/outside readable text.

- [x] **Step 4: Move contact details into the global footer**

Keep the existing email and social URLs, put the contact target at `#contato`, and make the navbar Contact link navigate to that target from every route. Keep the About link and project CTA working.

- [x] **Step 5: Verify the home layout at desktop and mobile widths**

Run: `npm run build`
Expected: PASS.

In the browser, check a desktop viewport and a 375px-wide viewport. Verify the hero blocks and tracking paths align, project cards do not overflow, About/Research stays left with the tree clear on the right, and no horizontal scrolling or overlapping controls appear on mobile.

## Task 5: Localize experience, chart, and finish end-to-end verification

**Files:**
- Modify: `src/pages/ExperienciaPage.jsx`
- Modify: `src/data/experience.js`
- Modify: `src/components/FogoCruzadoChart.jsx`
- Modify: `src/data/skills.js`
- Modify: `src/components/Skills.jsx`
- Modify: `src/components/ThemeToggle.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/i18n/messages.js`
- Modify: `index.html`
- Modify: `tests/i18n.test.js`

**Interfaces:**
- Experience items retain stable IDs and factual organizations/periods; their role and descriptive copy resolve from the active locale.
- `FogoCruzadoChart` reads chart titles, tabs, source notes, accessibility labels, and category translations from `useLocale()` while continuing to use the unchanged aggregate counts in `recifeSummary.json`.
- The document title/description and `document.documentElement.lang` follow the selected locale.

- [x] **Step 1: Add tests for experience and chart locale coverage**

Extend `tests/i18n.test.js` to assert that experience entries, skill-group labels, chart tabs/source copy, theme labels, and footer copy have matching non-empty keys in PT, EN, and KO.

- [x] **Step 2: Run the tests and verify any uncovered translations fail**

Run: `node --test tests/i18n.test.js tests/projects.test.js`
Expected: FAIL if any experience, skill, chart, theme, or footer content is missing in a locale.

- [x] **Step 3: Wire remaining screens and data to the locale context**

Localize the experience timeline, skills inventory, theme-control accessible labels, Fogo Cruzado chart text, and footer. Translate weekday and incident-category labels; keep neighborhood proper names and all underlying aggregate counts unchanged. Update document title/description for PT/EN/KO.

- [x] **Step 4: Run all tests and the production build**

Run: `node --test tests/i18n.test.js tests/projects.test.js`
Expected: PASS with no missing locale keys.

Run: `npm run build`
Expected: PASS with no unresolved imports or asset errors.

- [x] **Step 5: Perform the final browser acceptance pass**

With the dev server running, verify:
- PT, EN, and KR switch all visible copy, persist after refresh, and set `document.lang` to `pt`, `en`, and `ko`.
- Switching language does not navigate away from `/`, `/projetos`, or `/experiencia`.
- The header Projects link and “Ver todos” show all five catalogue records; the home shows only the three selected projects.
- `/projetos` loads on a direct visit and refresh under the configured GitHub Pages base path.
- All three Fogo Cruzado tabs remain interactive and translated while the displayed aggregate counts remain unchanged.
- The light/dark toggle, keyboard focus, reduced-motion behavior, decorative-image accessibility, mobile layout, and social/contact links still work.

## Implementation calls for review

- Keep the existing Korean ETL and skincare projects in the full catalogue; do not remove them when changing the three home-page highlights.
- Move the existing skills inventory to the full Projects page, preserving its content while keeping the home page aligned with the approved reference.
- Use original local illustrations unless the owner later supplies authentic project imagery.
- If project links are still unavailable during implementation, omit those links and use only verified project facts.
