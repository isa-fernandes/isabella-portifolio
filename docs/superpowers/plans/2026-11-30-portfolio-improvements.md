# Portfolio Improvements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve the portfolio catalogue, homepage navigation and hierarchy, project imagery, and brand assets according to the approved design.

**Architecture:** Keep the existing React/Vite/React Router SPA and localized message dictionaries. Filter visible catalog projects without deleting hidden source data, use local project image assets, and make homepage section navigation route-aware while retaining `/projetos` as the full catalogue destination.

**Tech Stack:** React 18, Vite 5, React Router 7, CSS, Node.js built-in test runner (`node:test`).

**Spec:** [2026-11-30-portfolio-improvements-design.md](../specs/2026-11-30-portfolio-improvements-design.md)

**Existing progress log:** [2026-11-27-portfolio-redesign-progress.md](./2026-11-27-portfolio-redesign-progress.md)

## Global Constraints

- Keep static hosting compatibility with GitHub Pages and the configured Vite base path.
- Keep the portfolio's current React 18, Vite, React Router, CSS, and built-in Node test setup.
- Preserve PT/EN/KO translations for changed visible labels, accessible names, page titles, and descriptions.
- Preserve factual project content, factual experience periods/organizations, publication URLs, and chart aggregate data.
- The Projects navbar item targets the homepage's selected-project section; the homepage's full-catalogue CTA continues to target `/projetos`.
- Keep the skincare sentiment record available in source data but exclude it from public homepage/catalogue rendering.
- Use source images only when permission or licensing permits reuse; record required attribution. Public accessibility alone is not proof of reuse permission. Ask the owner for a substitute image if no suitable reusable figure is available.
- Isabella supplied the tracking footage at `src/assets/projects/result_multiviewx.avi` and the replacement icon at `src/assets/illustrations/isabella-flower-logo.png` for Task 3. Use the footage as a muted looping video; convert it to a browser-compatible format if necessary.
- The current workspace has no Git repository. Do not initialize one or create commits; record task status and verification in the existing progress log.

## Review Focus

- **Unexpected catalogue membership/order:** a hidden project can reappear or a visible project can disappear. Task 1 tests the exact public ID list and retains the hidden record in source data.
- **Dashboard link or capture drift:** the Recife card could link to a different Power BI report or ship without a local screenshot. Task 1 tests the exact owner URL and local image existence; browser review checks the image against the live report.
- **Unclear article-image rights:** an accessible figure could be mistaken for a reusable one. Task 1 records the source/license and requests an owner asset when reuse permission is unclear; do not copy unlicensed material.
- **Cross-route anchors fail under the basename:** Projects or About can change the URL without scrolling to the target. Task 2 reproduces navigation from `/projetos` and `/experiencia` and checks the destination element position in the browser.
- **Locale-specific or inaccessible imagery/branding:** changed project images or hero video could lack useful alternatives or a localized accessible name. Tasks 1 and 3 assert localized image descriptions/video naming and inspect the controls and media in the browser.

---

## File Map

| File | Responsibility |
|---|---|
| `src/data/projects.js` | Project records, public catalogue IDs, image assets, Power BI destination |
| `src/assets/projects/` | Local Power BI and permitted article-figure images for visible projects |
| `src/components/ProjectCard.jsx` | Localized image alternative text and any required image attribution |
| `src/pages/ProjectsPage.jsx` | “Projetos” title and visible catalogue only |
| `src/components/Skills.jsx` | Reusable localized skills section, moved to the homepage |
| `src/pages/HomePage.jsx` | Homepage order, including Skills before About |
| `src/components/Navbar.jsx` | Projects/About/Contact targets and brand icon |
| `src/App.jsx` | Reliable route-aware scrolling to homepage hashes |
| `src/components/SelectedProjects.jsx` | Featured-work actions, with CTA remaining linked to `/projetos` |
| `src/components/Hero.jsx` | Owner-provided tracking video and its localized accessible name |
| `src/components/Footer.jsx` | Owner icon and no creator-credit line |
| `src/i18n/messages.js` | Localized catalogue heading, dashboard action, image descriptions, hero copy, and removal of unused footer credit |
| `src/App.css` | Catalogue-only image/spacing adjustments, homepage CTA emphasis, and contact-copy alignment |
| `index.html` | Base-path-safe favicon using the owner-provided icon |
| `tests/projects.test.js` | Visible catalogue IDs, dashboard URL, local media, image-copy coverage |
| `tests/i18n.test.js` | Locale resource coverage for new copy |
| `README.md` | Accurate routes, dashboard link, skills location, and removal of obsolete chart/Streamlit instructions |

## Task 1: Refine the public project catalogue and imagery

**Files:**
- Modify: `src/data/projects.js`
- Create: `src/assets/projects/fogo-cruzado-dashboard.png`
- Create: local real-image assets for the visible pedestrian-tracking and wearables projects under `src/assets/projects/`
- Modify: `src/components/ProjectCard.jsx`
- Modify: `src/pages/ProjectsPage.jsx`
- Modify: `src/i18n/messages.js`
- Modify: `src/App.css`
- Modify: `tests/projects.test.js`
- Modify: `tests/i18n.test.js`
- Modify: `README.md`
- Modify: `docs/superpowers/plans/2026-11-27-portfolio-redesign-progress.md`

**Interfaces:**
- Produces `VISIBLE_PROJECT_IDS = ["korean-etl-llm", "fogo-cruzado-recife", "pedestrian-tracking-gnn", "action-recognition-wearables"]` in `src/data/projects.js`. Keep `skincare-sentiment` in `projects` and in the locale dictionaries, but do not render it in public lists.
- The Recife project links to the exact owner-provided Power BI URL:
  `https://app.powerbi.com/view?r=eyJrIjoiNWMxM2M2NTMtYzkwNy00NDZhLTk4ZGEtNDQ2Y2VhMmM2MjEyIiwidCI6IjUyNzU0MWI1LTFjNTktNDkzOS04YTc4LTk0ZjdkNGY5YzBjZCJ9&nocache=1`
- Every visible catalogue card has localized, non-empty `imageAlt` copy. The Korean pipeline may keep its current SVG; the other three visible projects use local real images.
- If an article figure is reused, record its source/license and display any attribution the license requires with a localized credit label. Do not create an asset from a figure whose reuse terms are unclear.

- [x] **Step 1: Initialize the task log and write failing catalogue tests**

Link this plan from the existing progress log, add its four tasks as pending, and mark Task 1 in progress without changing the prior task history.

Update `tests/projects.test.js` to assert the exact `VISIBLE_PROJECT_IDS`, that the hidden skincare record remains in source data but is not in the visible ID list, and that the Recife project has the exact Power BI URL with no active chart-render flag. Assert that the three visible image-based projects use existing local raster assets and every public project has non-empty `imageAlt` strings in PT/EN/KO.

Update `tests/i18n.test.js` or the project locale tests to require the localized catalogue title to be “Projetos” / “Projects” / “프로젝트”, localized Power BI link labels, and localized attribution-label coverage.

- [x] **Step 2: Run the tests and verify the intended failures**

Run: `node --test tests/projects.test.js tests/i18n.test.js`

Expected: FAIL because the public list, dashboard URL, image descriptions, and localized catalogue title are not yet implemented.

- [x] **Step 3: Inspect the dashboard and source permissible images**

Open the owner-provided Power BI dashboard and inspect it at desktop and card-like widths. Choose and save a local screenshot/crop that communicates the dashboard clearly at card size without changing its content.

Inspect the public VISAPP and Sensors article pages for usable project imagery. Confirm reuse permission and required attribution before saving any figures. If the dashboard is inaccessible or a suitable/permitted project image cannot be found, ask Isabella for that specific asset and wait before representing it as real imagery.

- [x] **Step 4: Add the visible catalogue, dashboard link, image alternatives, and attribution**

Add `VISIBLE_PROJECT_IDS` and render only those IDs in `ProjectsPage`. Add the exact Power BI report link to Recife; use locally saved real images for the public projects other than the Korean pipeline. Provide a localized alternative text for each visible card image. Render source/attribution information with a localized label when the source's terms require it. Remove the obsolete `interactiveChart` flag from the Recife project but leave the chart component and aggregate data untouched.

Change the localized catalogue heading to “Projetos” / “Projects” / “프로젝트”. Remove the chart and skills sections from `ProjectsPage`. Scope the smaller images and reduced title-to-card spacing to `.projects-page` so homepage cards retain their design. Update README route and project-analysis descriptions to reflect the Power BI link, removed chart, and skills location; remove the now-obsolete Streamlit/interactive-chart instructions.

- [x] **Step 5: Run focused tests**

Run: `node --test tests/projects.test.js tests/i18n.test.js`

Expected: PASS; the visible list is exactly the four IDs above, the hidden project remains in data but is not public, the Power BI URL is exact, local public images exist, and translated image descriptions/catalogue labels are non-empty.

- [x] **Step 6: Check the catalogue in the browser**

Verify `/projetos` shows four cards, the title is simply “Projetos” in Portuguese, no skincare project or interactive chart appears, the Recife image matches the live dashboard, and the paper-image attributions are present where required. Check catalogue image sizing and title spacing at desktop and mobile widths.

**Task 1 verification:** `node --test tests/projects.test.js tests/i18n.test.js` passed 12/12. Browser review confirmed the four expected cards, “Projetos” heading, exact dashboard link, no skincare/chart/Skills, visible attribution for both article figures, all local images decoding, and no horizontal overflow at a 375px viewport. The Power BI dashboard capture and research figures were visually inspected.

## Task 2: Reorder homepage content and fix section navigation

**Files:**
- Modify: `src/pages/HomePage.jsx`
- Modify: `src/pages/ProjectsPage.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/SelectedProjects.jsx`
- Modify: `src/components/ProjectCard.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.css`

**Interfaces:**
- The homepage order is Hero, ProfileHighlights, SelectedProjects, Skills, then the existing About/Research block.
- The navbar Projects item targets the homepage's `#projetos` section. The “Ver todos os projetos” CTA remains the route to `/projetos`.
- About and Contact links continue targeting their home sections and work from `/`, `/projetos`, and `/experiencia`.

- [x] **Step 1: Reproduce anchor and content-placement behavior before implementation**

In the browser, open `/projetos`, activate “Sobre”, and verify the URL and vertical position of `#sobre`; repeat from `/experiencia`. Activate navbar “Projetos” from each route and check whether it reaches the homepage's `#projetos` section. Record the observed failure before changing the router.

**Baseline:** From both `/projetos` and `/experiencia`, About sets `/#sobre` but leaves `scrollTop` at 0 while the target remains below the viewport. Projects still goes to `/projetos`, and the homepage has no Skills section. The current cause is that the full navigation reaches the hash before React renders the target, while `ScrollToTop` skips hash navigation.

- [x] **Step 2: Move the Skills section to the homepage**

Render the existing `Skills` component after `SelectedProjects` and before `#sobre` in `HomePage.jsx`. Remove it from `ProjectsPage.jsx` without changing the existing skill groups or localized content.

- [x] **Step 3: Route menu links to homepage sections and correct scrolling**

Update navbar Projects to target `/#projetos`. Keep About and Contact targeting `/#sobre` and `/#contato`. Adjust the router's hash-scroll behavior in `App.jsx` so these links scroll to the rendered section after navigation, including when leaving `/projetos` or `/experiencia`; preserve the current scroll-to-top behavior for route changes without hashes.

- [x] **Step 4: Emphasize featured-project actions and align contact copy**

Use the existing primary button style for the featured-project card actions and “Ver todos os projetos” so they are more prominent than secondary actions. Align the “Vamos conversar?” heading to the left edge of its supporting paragraph.

- [x] **Step 5: Verify route and section behavior in the browser**

From `/projetos` and `/experiencia`, verify navbar Projects reaches `#projetos`, About reaches `#sobre`, and Contact reaches `#contato`. Confirm the URL contains the expected homepage hash, the target is visible below the sticky navbar, Skills appears before About on `/`, and Skills is absent from `/projetos`.

Run: `node --test tests/projects.test.js tests/i18n.test.js`

Expected: PASS.

**Task 2 verification:** `node --test tests/projects.test.js tests/i18n.test.js` passed 12/12 and `npm run build` succeeded. Browser checks verified navbar Projects/About/Contact from `/`, `/projetos`, and `/experiencia`; targets remain below the sticky navbar at desktop and 375px. Direct routes and scroll-to-top remain functional; reduced-motion mode was checked. Skills appears before About only on the homepage, homepage featured actions are primary while catalogue actions remain unchanged, contact copy is left-aligned, and mobile has no horizontal overflow.

## Task 3: Use the owner-provided tracking video and brand icon

**Files:**
- Modify: `src/components/Hero.jsx`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/i18n/messages.js`
- Modify: `index.html`
- Add: `src/assets/projects/result_multiviewx.mp4`
- Add: `src/assets/projects/result_multiviewx-poster.jpg`
- Use: `src/assets/illustrations/isabella-flower-logo.png`
- Modify: `src/App.css`
- Modify: `tests/i18n.test.js`

**Interfaces:**
- Consumes: the owner-provided tracking footage and transparent PNG icon. The supplied AVI is not playable by the browser directly; convert it to a browser-compatible video format.
- The hero video has a localized accessible name, autoplays muted in a loop inline, and respects reduced-motion preferences; tracking overlays and corner ornaments remain decorative.
- The owner's icon replaces every standalone `IF` brand mark in the header/footer and the favicon. Keep the existing sun/moon theme toggle icons unchanged.
- The footer no longer displays the creator-credit line.

- [x] **Step 1: Request the two owner assets**

Isabella provided `src/assets/projects/result_multiviewx.avi` and `src/assets/illustrations/isabella-flower-logo.png`. The AVI's Motion-JPEG stream is readable but direct browser playback fails; use the footage as a looping video after conversion to a browser-compatible format. The PNG icon is transparent and has been visually inspected.

- [x] **Step 2: Write failing browser assertions for the current branding**

Verify the hero still uses the generic illustration, the header/footer still show `IF`, the favicon is not the owner's icon, and the creator credit is present. Record the current UI behavior as the RED baseline. Add a focused locale test for the hero video's accessible name and observe its expected failure before implementation.

- [x] **Step 3: Replace the generic hero artwork and monograms**

Convert the supplied tracking footage to an optimized browser-compatible video and use it in `Hero.jsx` with a localized accessible name. Keep the existing decorative tracking overlay and peach blocks. Use the supplied icon in all standalone brand-mark locations and as the favicon while preserving the configured Vite base path. Remove the credit text from the footer and its unused locale entries; keep contact/social links.

- [x] **Step 4: Verify brand assets and accessibility**

In the browser, verify the supplied hero video and brand icon render on `/`, `/projetos`, and `/experiencia`; the favicon URL resolves under the configured base path; no standalone “IF” or creator-credit line remains; and the theme toggle still works in both themes. Confirm a meaningful localized video name and decorative overlay semantics.

Run: `node --test tests/projects.test.js tests/i18n.test.js`

Expected: PASS.

**Task 3 verification:** `node --test tests/projects.test.js tests/i18n.test.js` passed 13/13; `npm run build` succeeded and the built favicon resolves under `/isabella-portifolio/assets/`. The AVI was confirmed unplayable in Chromium, converted to H.264 MP4 at its original 6 fps (6.67 s, 1.96 MB), and decoded without FFmpeg errors; its poster is 172 KB. Browser verified actual looping playback, reduced-motion pause on initial load and resume when motion is allowed, PT/EN/KO accessible names, header/footer icons and favicon on all three routes, theme toggling, and no 375px horizontal overflow. The RED browser assertions and localized-message tests failed before implementation as expected.

## Task 4: Complete integrated acceptance and update the task ledger

**Files:**
- Modify: `docs/superpowers/plans/2026-11-27-portfolio-redesign-progress.md`
- Modify: `docs/superpowers/specs/2026-11-30-portfolio-improvements-design.md` to reflect the owner-provided tracking video direction
- Modify: this plan's task checkboxes/status as completed.
- Modify: `README.md` only if integrated behavior reveals any stale route/content description.

**Interfaces:**
- Consumes: completed deliverables from Tasks 1–3.
- Produces: final recorded status and verification results for the four improvements tasks in the existing progress log.

- [x] **Step 1: Run the full focused test suite and production build**

Run: `node --test tests/i18n.test.js tests/projects.test.js`

Expected: PASS with all tests green.

Run: `npm run build`

Expected: PASS with no unresolved imports or asset errors. Record any existing bundle-size warning without expanding scope to optimize it.

**Step 1 verification:** `node --test tests/i18n.test.js tests/projects.test.js` passed 13/13. `npm run build` succeeded with 67 modules transformed and no asset/import errors or bundle-size warning.

- [x] **Step 2: Verify route, content, responsive, and locale acceptance**

In the browser, verify:
- `/` shows the three featured projects and Skills before About; all featured actions are visible and link to their intended destinations.
- `/projetos` shows four cards, title “Projetos” (localized equivalents on EN/KO), real local images except the Korean pipeline illustration, the exact Power BI link, no skincare card, no chart, and no Skills section.
- `/projetos` and `/experiencia` still load directly and after refresh under `/isabella-portifolio/`.
- Navbar Projects and About work from `/`, `/projetos`, and `/experiencia`; Contact reaches the footer target.
- The same locale copy is complete in PT/EN/KO; switching language preserves the current route.
- Desktop and 375px mobile layouts have no horizontal overflow or overlapping content. Theme, keyboard focus, reduced motion, image alternatives, attribution, and social/contact links remain usable.

**Step 2 verification:** Browser acceptance confirmed the three featured projects and Skills-before-About order; featured actions and the full-catalogue CTA are visible and point to their intended destinations. The catalogue has four cards, localized headings, the exact Power BI URL, decoded local images, two attribution links, and no sentiment project/chart/Skills. Direct route refreshes and Projects/About/Contact anchors from all three routes passed; PT/EN/KO switching preserved `/projetos`. At desktop and 375px, all routes had no horizontal overflow or overlapping cards/hero columns. Theme toggle, visible keyboard focus, video autoplay/reduced-motion pause and resume, image alternatives, contact alignment, and social links passed. The favicon resolves under the configured base path, with no standalone `IF` or creator-credit text.

- [x] **Step 3: Update the existing progress log**

Link this plan from the existing progress log, record the four task statuses and verification evidence, and preserve the prior completed redesign tasks. Mark this plan complete only after the browser acceptance, tests, and build have been checked.

**Step 3 verification:** The progress log now records Tasks 1–4 as complete without changing the prior redesign history. The design spec now reflects the owner-provided looping video, superseding its earlier static-image wording. The README was left unchanged because its route, dashboard, and catalogue descriptions match the validated site.

## Notes

- The previous redesign's five tasks are already complete; this plan starts a new four-task sequence and does not reopen or repeat them.
- This workspace is not a Git repository, so do not add commit steps or initialize a repository.
- Do not begin Task 2 or Task 3 in the same turn that completes a prior task; the owner explicitly advances one task at a time.
