# Portfolio Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Polish the hero, project actions, footer, and language selector without changing the approved portfolio content or navigation.

**Architecture:** Keep the existing React/Vite structure. Use `lucide-react` only for external-link icons inside project-card action links, keep Korean locale resources supported but not selectable in the visible selector, and apply the remaining visual changes directly in their current components.

**Tech Stack:** React 18, Vite 5, React Router 7, CSS, `lucide-react`, Node.js built-in test runner (`node:test`).

**Spec:** [2026-11-30-portfolio-polish-design.md](../specs/2026-11-30-portfolio-polish-design.md)

**Progress log:** [2026-11-27-portfolio-redesign-progress.md](./2026-11-27-portfolio-redesign-progress.md)

## Global Constraints

- Preserve the current React/Vite application, styling conventions, base-path compatibility, and PT/EN/KO message completeness.
- Use `lucide-react` for the external-link icon, as selected by the owner; keep the icon decorative because each action retains its text label.
- Keep the publication-image credits as they are. The reused figures require attribution under their licenses.
- The workspace is not a Git repository; do not initialize Git or create commits.

## Review Focus

- **Persisted Korean locale:** a browser with `portfolio-locale=ko` must still be able to switch to Portuguese or English although no KR button is visible; test that `SELECTABLE_LOCALES` is `["pt", "en"]` while supported locales remain `["pt", "en", "ko"]`.
- **Card action scope:** all project action links should show the external-link icon, while image-credit links and the separate “Ver todos os projetos” CTA do not; verify both homepage and catalogue in the browser.
- **Footer navigation:** removing the signature must leave `#contato`, email, LinkedIn, and GitHub available; verify the target and links after the change.
- **Decorative hero details:** removing the central overlay must retain both corner rectangles and all four squares; verify the SVG overlay is absent and decorative elements remain.
- **Licensed project images:** the two existing attribution notices must remain visible and linked to their source and license; verify the credits remain on both affected cards.

---

## File Map

| File | Responsibility |
|---|---|
| `src/components/Hero.jsx` | Remove the central tracking overlay SVG only |
| `src/components/ProjectCard.jsx` | Render Lucide external-link icon in project action links |
| `src/components/Footer.jsx` | Remove the signature row while preserving Contact |
| `src/components/LanguageSelector.jsx` | Render only the selectable locale options |
| `src/i18n/locale.js` | Distinguish selectable locales from supported locales |
| `src/data/projects.js` | Update the Recife project's base skill tags |
| `src/i18n/messages.js` | Localize the two Recife skill tags in PT/EN/KO |
| `src/App.css` | Remove signature styling and style the small action icon |
| `package.json`, `package-lock.json` | Add and lock `lucide-react` |
| `tests/i18n.test.js` | Test locale support versus visible selection |
| `tests/projects.test.js` | Test the exact Recife skills across locales and source data |
| `docs/superpowers/plans/2026-11-27-portfolio-redesign-progress.md` | Track this polish task and verified outcome |

## Task 1: Polish hero, project cards, footer, and locale selector

**Files:**
- Modify: `tests/projects.test.js`
- Modify: `tests/i18n.test.js`
- Modify: `src/i18n/locale.js`
- Modify: `src/components/LanguageSelector.jsx`
- Modify: `src/data/projects.js`
- Modify: `src/i18n/messages.js`
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `src/components/Hero.jsx`
- Modify: `src/components/ProjectCard.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/App.css`
- Modify: `docs/superpowers/plans/2026-11-27-portfolio-redesign-progress.md`

**Interfaces:**
- `SUPPORTED_LOCALES` remains `["pt", "en", "ko"]`; add `SELECTABLE_LOCALES = ["pt", "en"]` for the visible selector only.
- The Recife project and each locale display exactly two skills: PT `["Power BI", "Análise de Dados"]`, EN `["Power BI", "Data Analysis"]`, KO `["Power BI", "데이터 분석"]`.
- Project action anchors keep their current labels, `target="_blank"`, and `rel="noopener noreferrer"`; add a decorative 16px Lucide `ExternalLink` icon. Do not add an icon to attribution links or “Ver todos os projetos.”
- Keep the “Vamos conversar?” section and its links unchanged; remove only `footer__signature`, including its flower icon and year.
- Keep both corner spans and all four square spans; remove only the `hero__tracking` SVG.
- Preserve `imageAttribution` data and visible credit markup.

- [x] **Step 1: Write failing tests and capture the browser baseline**

In `tests/projects.test.js`, assert that the Recife source record uses exactly `["Power BI", "Análise de Dados"]` and that the PT/EN/KO message arrays equal the exact values above.

In `tests/i18n.test.js`, assert `SELECTABLE_LOCALES` is `["pt", "en"]` and `SUPPORTED_LOCALES` remains `["pt", "en", "ko"]`.

In the browser, record the current state before implementation: the center overlay SVG exists, the signature row exists, KR is selectable, and project action anchors do not yet render an external-link icon. Confirm current credits and contact links so they can be preserved.

**Step 1 result:** The new tests failed as expected for the Recife skill arrays and missing `SELECTABLE_LOCALES` contract. Browser baseline showed the overlay, signature, KR button, and missing action icons; it also confirmed two corner rectangles, four squares, two image credits, and three contact links.

- [x] **Step 2: Run the tests and verify the intended failures**

Run: `node --test tests/projects.test.js tests/i18n.test.js`

Expected: FAIL only for the new Recife skill values and missing visible-locale contract.

The browser baseline should confirm the four UI conditions listed in Step 1 before they are changed.

**Step 2 result:** The test run reported 2 expected failures and 13 passing tests, with no unrelated failures.

- [x] **Step 3: Implement the locale and Recife skill contracts**

Export `SELECTABLE_LOCALES` from `src/i18n/locale.js`; leave `SUPPORTED_LOCALES` unchanged. Use the selectable list when rendering `LanguageSelector` buttons, keeping the PT and EN labels and omitting only KR. Update the Recife skill field in `src/data/projects.js` and its PT/EN/KO message entries.

**Step 3 result:** Focused tests passed 15/15 after updating the locale contract and Recife skills.

- [x] **Step 4: Add the selected icon library**

Ran `npm install lucide-react`; npm added the dependency and updated `package-lock.json`. `npm audit --omit=dev` reported zero production vulnerabilities. Full `npm audit` reported three moderate/high findings in the existing development toolchain; no unrelated upgrades were applied.

- [x] **Step 5: Apply the focused component and style changes**

Remove only the central `hero__tracking` SVG from `Hero.jsx`. In `ProjectCard.jsx`, render Lucide `ExternalLink` inside each project action anchor with `aria-hidden="true"` and `focusable="false"`; do not render it in image credits or in the separate catalogue CTA. In `Footer.jsx`, remove only the `footer__signature` markup. Remove only the now-unused tracking-overlay and signature styles, and add a compact size/gap rule for the icon without changing button labels or targets.

- [x] **Step 6: Run focused tests and build**

Run: `node --test tests/i18n.test.js tests/projects.test.js`

Expected: PASS with all tests green, including the exact Recife skill labels and locale contracts.

Run: `npm run build`

Expected: PASS with `lucide-react` resolved and no asset/import errors.

**Step 6 verification:** `node --test tests/i18n.test.js tests/projects.test.js` passed 15/15. `npm run build` succeeded with Lucide resolved and no asset/import errors.

- [x] **Step 7: Verify the UI in the browser**

Check `/`, `/projetos`, and `/experiencia` under the configured base path. Confirm the hero overlay is gone while the two corner rectangles and four squares remain; all project action links display the Lucide icon, while the credits and “Ver todos os projetos” do not; the icon is hidden from assistive technology while link text remains accessible; the contact content/links remain without the icon-and-year signature; and only PT/EN buttons appear while both languages remain switchable. Set the stored locale to `ko` before loading a route, verify Korean content still renders and can switch to PT/EN, and confirm the Recife skill labels in each locale.

**Step 7 verification:** Browser checks passed on all three routes. The home has no central overlay, retains two corners/four squares, shows 4/4 project action icons, keeps the full-catalogue CTA icon-free, preserves both image credits and all contact links, and has no footer signature. The catalogue has 5/5 action icons. The accessible Power BI link name remains unchanged and its icon is `aria-hidden`/non-focusable. PT/EN are the only visible options; a saved Korean locale still renders Korean and can switch to PT/EN. Recife skills are correct in PT/EN/KO. No horizontal overflow appeared at 375px.

- [x] **Step 8: Update the task ledger**

Mark this task complete in the progress log only after the focused tests, build, and browser checks pass. Record the dependency addition, changed UI, preserved attributions/contact behavior, and verification evidence. Do not create Git commits.

**Step 8 result:** Updated the progress log with completion status and test/build/browser evidence.
