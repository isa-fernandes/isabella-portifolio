# Portfolio Polish Design

## Intent

Make the existing portfolio's hero, project cards, contact footer, and language selector feel cleaner while preserving its current content, navigation, and accessibility.

## Goals

- Remove only the tracking-line/box SVG over the hero video; retain the two corner rectangles and four squares below it.
- Keep the publication-image credits as they are. The reused figures require attribution under their licenses.
- Show only “Power BI” and “Análise de Dados” as the Recife project's skills, translated for every supported locale.
- Add Lucide's external-link icon to project-card action links that open a new tab. Do not add it to “Ver todos os projetos.”
- Keep the “Vamos conversar?” contact content and links; remove only the footer signature row containing the flower icon and year.
- Hide Korean from the visible language selector while retaining Korean message resources and locale support. Existing Korean locale state remains switchable to Portuguese or English.

## Non-goals

- Removing required image attribution, replacing the article figures, or changing their source/license information.
- Removing the contact section, its links, or the navbar's Contact destination.
- Removing Korean translations or changing the default locale.
- Changing any other project skills, links, or content.

## Constraints

- Preserve the current React/Vite application, styling conventions, base-path compatibility, and PT/EN/KO message completeness.
- Use `lucide-react` for the external-link icon, as selected by the owner; keep the icon decorative because each action retains its text label.
- The workspace is not a Git repository; do not initialize Git or create commits.

## Approaches

1. **Use Lucide React in existing card links — selected.** Add the focused `lucide-react` dependency and render its `ExternalLink` icon inside each project action link. This meets the owner's library preference while keeping the icon tree-shakeable and the full-catalogue CTA distinct.
2. **Use a custom inline SVG.** This avoids a dependency but does not meet the owner's explicit preference for an icon library.
3. **Use `react-icons`.** This offers many icon packs but adds a broader dependency than needed for a single icon.

## Implementation outline

- Remove the `hero__tracking` SVG from `Hero.jsx`, leaving the corner spans and four square spans untouched.
- Update Recife skills in the project source and PT/EN/KO messages.
- Add `ExternalLink` to each action anchor rendered by `ProjectCard`; do not add it to credit links or the separate “Ver todos os projetos” link.
- Remove `Footer`'s signature markup and only the styles dedicated to that signature.
- Remove the `ko` entry from the visible options in `LanguageSelector`; preserve the locale provider's supported-locale list and all Korean messages.

## Verification

- Add focused tests for the Recife skill labels and the distinction between supported locales and visible language choices.
- Run `node --test tests/i18n.test.js tests/projects.test.js` and `npm run build`.
- In the browser, verify the hero overlay is gone while the corner rectangles and four squares remain; card action links have the external-link icon while “Ver todos os projetos” does not; the image credits remain; contact links remain without the signature row; and the visible language selector contains PT/EN but not KR.
- Check that the new icon is hidden from assistive technology while the link labels remain accessible.
