# Portfolio Improvements Design

## Intent

Refine Isabella's portfolio so visitors can move from the homepage to the selected work, recognize the projects through real imagery, and find the full project catalogue without redundant content. Preserve the existing React/Vite application, editorial visual language, and PT/EN/KO localization.

## Current state

- The homepage shows three selected projects and a generic computer-vision illustration in the hero.
- The Projects route currently renders five cards, an interactive Recife chart, and the skills inventory. The chart and skills make the catalogue page longer than requested.
- The Fogo Cruzado project has no public dashboard link in its card. The user supplied a public Power BI report URL and requested an evaluated local screenshot.
- The navigation's Projects item opens the full catalogue. The user wants it to scroll to the homepage's selected-project section instead.
- About and Contact links point to homepage anchors, but the user reports that About does not scroll correctly when clicked from another route.
- The header and footer initially used an `IF` monogram, and the footer included a creator-credit line. The owner supplied a replacement icon and original tracking footage for Task 3.
- Existing UI text and metadata are localized in Portuguese, English, and Korean.

## Goals

- Make the Recife project card link to the supplied Power BI dashboard and use a local, carefully framed screenshot of the dashboard as its real project image.
- Use real images for every project shown in the full catalogue, except the Korean study pipeline, which may keep its current illustration. Research article images only when their reuse terms are clear; attribute reused images as required. If a suitable image cannot be found or its reuse rights are unclear, ask the owner for an image in that task.
- Change the full-catalogue heading to “Projetos”, hide the skincare sentiment project from the visible portfolio, remove the interactive chart section, and reduce the title-to-content gap and project image size on that page.
- Show skills on the homepage above About, not on the full catalogue page.
- Make the navbar's Projects item lead to the homepage project section, while keeping the existing “Ver todos os projetos” action as the way to open the full catalogue.
- Make About and other homepage section navigation scroll correctly when activated from `/projetos` or `/experiencia`.
- Make project-section buttons easier to notice and align “Vamos conversar?” with its supporting text.
- Replace standalone “IF” marks in the header/footer and the favicon with the owner's icon, replace the generic hero artwork with the owner's supplied tracking footage as a muted looping browser-compatible video, and remove the final creator-credit line.
- Preserve factual project content, working external links, responsive behavior, accessibility, theme switching, and all three supported locales.

## Non-goals

- Redesigning the site from scratch or changing the React/Vite/React Router stack.
- Deleting the hidden skincare project data or removing it from version history; it should simply not render in the public project lists.
- Removing the “Ver todos os projetos” link or the `/projetos` route.
- Changing chart data or counts as part of removing the chart from the page.
- Reproducing article figures when the reuse license or permission is unclear.

## Approaches

### A. Four cohesive tasks — selected by the owner

1. **Project catalogue and media:** inspect and capture the public Power BI dashboard; add its project link; source real, reusable imagery for visible catalogue projects; hide skincare; simplify the catalogue heading/content; remove the chart and move skills off the route.
2. **Homepage structure and navigation:** place skills above About; route Projects to the homepage project section; fix cross-route anchor scrolling; make project actions more visible; align the contact heading with its supporting copy.
3. **Brand assets and credit:** use the owner-provided tracking footage and icon in the hero, header/footer marks, and favicon; convert the footage if needed for browser playback, and remove the creator credit.
4. **Integrated verification and progress tracking:** verify all three locales, routes, navigation, images, catalogue contents, theme, mobile layout, and update the task log.

This keeps each task bounded around a coherent visitor-facing outcome while preserving the user's one-task-at-a-time workflow. Asset-dependent tasks explicitly request owner-provided files only when needed.

### B. One small task per requested change

This gives the owner the most granular review points, but creates many prompts, repeated tests, and ordering overhead for closely related changes.

### C. Two large implementation tasks

This reduces task overhead but combines asset acquisition, routing behavior, content filtering, and visual work, making review and troubleshooting less focused.

The owner selected **Approach A**.

## Constraints and content rules

- Keep the portfolio's current React 18, Vite, React Router, CSS, and built-in Node test setup.
- Preserve PT/EN/KO translations for changed visible labels, accessible names, page titles, and descriptions.
- The Projects navbar item targets the homepage's selected-project section; the homepage's full-catalogue CTA continues to target `/projetos`.
- Keep the skincare sentiment record available in source data but exclude it from public homepage/catalogue rendering.
- Preserve existing project summaries, factual claims, publication URLs, organizations, and chart aggregate data.
- The Power BI report URL is owner-provided:
  `https://app.powerbi.com/view?r=eyJrIjoiNWMxM2M2NTMtYzkwNy00NDZhLTk4ZGEtNDQ2Y2VhMmM2MjEyIiwidCI6IjUyNzU0MWI1LTFjNTktNDkzOS04YTc4LTk0ZjdkNGY5YzBjZCJ9&nocache=1`
- Use source images only when permission or licensing permits reuse; record required attribution. Public accessibility alone is not proof of reuse permission. Ask the owner for a substitute image if no suitable reusable figure is available.
- The owner supplied the tracking footage and replacement icon for Task 3. Use the footage as a muted looping video with reduced-motion support.
- Preserve GitHub Pages base-path compatibility for internal navigation and the favicon.

## Acceptance criteria

- The Recife project card opens the exact Power BI report URL and displays a local screenshot selected after inspecting the full dashboard for clarity and usefulness at card size.
- The full Projects route is titled “Projetos”, shows no skincare card or interactive chart, has no skills section, and renders the other public projects with permitted real images. The Korean pipeline may retain its current illustration.
- The catalogue cards have visibly smaller images and less space between the page title and project content without harming card readability.
- The homepage includes the skills inventory before About. Project actions have stronger visual emphasis, and the contact heading aligns with the supporting text.
- Navbar Projects navigates to the homepage's selected-project section; About works from the homepage, `/projetos`, and `/experiencia`.
- The owner-provided tracking video appears in the hero, plays muted in a loop, and respects reduced-motion preferences. The owner icon replaces the header/footer monograms and favicon. The creator-credit text is absent.
- PT/EN/KO behavior remains complete; locale switching does not unexpectedly change routes. Page title and description remain localized.
- Direct visits/refreshes on `/projetos` and `/experiencia` continue to work under the configured base path.
- No horizontal overflow or overlapping content appears at mobile width; focus, reduced motion, theme switching, image alternatives, and external links remain usable.
- Focused tests and the production build pass.

## Left to the builder

- Inspect the Power BI report at desktop and card-like sizes, then choose the clearest local crop/viewport for the project card. Do not alter dashboard data or claims.
- Verify image reuse terms before copying figures from the publication pages; ask the owner when permissions or a suitable image are unclear.
- Diagnose the cross-route anchor behavior in the current router before selecting the smallest reliable implementation.
- Keep catalogue-only image sizing scoped to the catalogue so the homepage's featured-card design is not unintentionally changed.
- Preserve the approved section order except for placing skills immediately before About.
- Continue the existing task ledger at `docs/superpowers/plans/2026-11-27-portfolio-redesign-progress.md` as the source of truth for the one-task-at-a-time workflow; link the new implementation plan there and record each new task's status and verification.
- Use one owner-provided source icon file (SVG or transparent PNG) for the header, footer, and favicon, adapting only its presentation/format. If it is not legible in both site themes, ask the owner for a suitable alternate rather than redrawing the mark.
