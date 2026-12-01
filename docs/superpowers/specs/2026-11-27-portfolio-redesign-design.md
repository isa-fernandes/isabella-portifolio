# Portfolio Redesign Design

## Intent

Refresh Isabella Fernandes's portfolio to match the approved editorial portfolio reference while keeping the site content accurate, usable on mobile, and available in Portuguese, English, and Korean. The home page should give visitors a concise introduction and three strong research/project examples; a separate Projects destination should expose the complete catalogue.

## Context

The site is a React 18 + Vite SPA using React Router, CSS custom properties, reusable components, data-driven project and experience content, and a persisted light/dark theme. The home page currently renders the hero, about, skills, all projects, and contact as separate sections. The `/experiencia` route shows the full career timeline. Project cards are driven by `src/data/projects.js`; the Fogo Cruzado card can render an interactive chart from a static summary.

The approved visual direction uses a warm ivory/blush background, wine accents, editorial serif headings, fine rules, rounded project cards, a two-column hero, and a narrow About/Research Interests composition on the left with a botanical illustration left clear on the right. Peach blocks and computer-vision tracking details frame the hero image.

## Goals

- Reshape the home page to the approved visual hierarchy: header, two-column hero, education/interests/location strip, three featured projects, compact About and Research Interests, and social/contact footer.
- Add a functional PT / EN / KR selector and localize all user-visible content on the home page, project catalogue, and experience route.
- Make the header's “Projetos” destination show the full project catalogue, while the home page shows only the chosen featured projects.
- Feature these projects on the home page:
  - Ocorrências em Recife
  - Pedestrian Tracking with GNNs
  - Action Recognition on Wearables
- Preserve responsive behavior, accessibility, light/dark theme functionality, the experience route, existing project data, and the Fogo Cruzado chart.
- Use clear, consistent line icons for education, research topics, and location; retain the peach hero corner blocks and the botanical/tree decoration.

## Non-goals

- Replacing React, Vite, or React Router.
- Rebuilding the Fogo Cruzado analysis or creating a live backend.
- Removing the existing Korean ETL or skincare project records. They remain in the full catalogue unless the owner later requests otherwise.
- Inventing repository, paper, metric, or image details for the two newly featured research projects.
- Redesigning the separate experience timeline beyond applying the new visual system and translations where needed for consistency.

## Anti-goals

- Do not turn the homepage into a dense list of every project; it should remain focused on the three selected highlights.
- Do not use decorative placeholders, inaccurate screenshots, or unsupported project claims as final portfolio content.
- Do not sacrifice keyboard access, readable contrast, reduced-motion preferences, mobile layout, or the current theme switch to match the reference.
- Do not add a large UI framework or replace reusable components with a monolithic page.

## Approaches

### 1. Evolve the current component structure and add a lightweight locale context — selected

Keep the current React/Vite/Router stack and reuse the existing component boundaries. Reshape the home page, add a full catalogue route/page, and move localized strings and project/experience copy into PT/EN/KR dictionaries. A small locale context follows the existing ThemeContext pattern, persists the chosen language, and updates the document language attribute.

This keeps the implementation dependency-free and fits a static portfolio with a small number of routes and content blocks. It also lets existing data and the Fogo Cruzado visualization remain intact.

### 2. Evolve the current components with i18next/react-i18next

Use the same page structure and project data but add a full i18n library for locale resources, fallback behavior, and future localization features. This is a good fit for a much larger or frequently expanded translated site, but adds dependencies and setup that are not currently needed for the portfolio's content scale.

The owner selected approach 1.

## Design and behavior

- Header: initials and name; links for Início, Projetos, Sobre, and Contato; language selector for PT/EN/KR. Preserve the existing light/dark toggle in a compact, accessible position alongside the language control.
- Home hero: concise localized headline and summary with primary project and secondary about actions. Place an authentic research/project visual beside the copy. Use subtle computer-vision detection/track overlays and the reference's peach corner blocks without obscuring the image.
- Information strip: “Mestrado em Ciência da Computação · UFPE”, “Interesses: ML, Visão Computacional”, and “Recife, Brasil”, using consistent line icons and separators. These facts come from the supplied reference.
- Featured work: show exactly the three selected projects in the approved order. Cards use authentic imagery, category, concise localized description, relevant technology tags, and available code/paper/detail links. Keep the Fogo Cruzado visualization available without forcing the large chart into the compact featured card.
- Full catalogue: add a dedicated localized Projects page/route reachable from the header and “Ver todos” link. Include the three featured projects plus the remaining current project records, with a way to access the existing Fogo Cruzado analysis. Preserve the GitHub Pages SPA fallback behavior for direct route loads and refreshes.
- About and research interests: keep both columns compact and left-aligned, with a clear open area on the right for the botanical/tree artwork. Show Visão Computacional, Machine Learning, Edge AI, Ciência de Dados, Deep Learning, and Aplicações reais, as in the reference. Keep the existing experience page as the full career history.
- Footer: initials/name, social profiles, and contact email. The Contato navigation item should remain usable and lead to the contact information.
- Responsive behavior: collapse hero and project grid as needed; keep the About/Research content readable and left aligned, reduce the tree artwork so it does not cover content, and keep language/theme controls operable on narrow screens.
- Localization: cover navigation, buttons, headings, project content, chart labels, theme-control accessible labels, experience content, and footer. Persist the selected locale, set the document `lang` attribute (`pt`, `en`, or `ko`), and provide a sensible default and invalid-storage fallback.

## Content and assets

- Reuse factual content already present in project and experience data where it applies, including the existing Fogo Cruzado work, 3D pedestrian tracking publication, and wearable activity-recognition research.
- Add project metadata for the two newly featured items without making up links or claims. Confirm their public links and final summaries with the owner if these cannot be derived from existing project material.
- The owner confirmed the public paper links for Pedestrian Tracking with GNNs (`https://www.scitepress.org/PublishedPapers/2023/116747/116747.pdf`) and Action Recognition on Wearables (`https://www.mdpi.com/1424-8220/23/12/5756`). Neither project has public code. The owner also requested a link from the pedestrian project to its video folder (`https://drive.google.com/drive/folders/1yPbJ9UrzKJcvpgsaKJie2BLi57WCAo6U?usp=sharing`).
- The owner approved summaries based on existing experience records: first-author VISAPP 2023 3D pedestrian tracking with a graph neural network in PyTorch, improving throughput from 20 to 40 fps; and ExtraSensory wearable activity recognition using IMU frequency features, improving balanced accuracy from 73.75% to 86%, with on-device smartwatch inference and co-authorship in Sensors (2023).
- Use owner-provided project/hero imagery if available; otherwise create original illustrations that clearly represent the work. Do not use the screenshot's unrelated sample project imagery as if it represented Isabella's work.
- Translate existing copy into English and Korean while preserving the original facts and technical meaning.

## Constraints

- Keep static hosting compatibility with GitHub Pages and the configured Vite base path.
- No new dependency is required for localization.
- Preserve the existing theme persistence, project data-driven rendering, Fogo Cruzado chart, and experience route.
- Treat all decorative images as non-essential to content and provide empty alternative text or `aria-hidden` where appropriate.

## Left to the builder

- Choose exact CSS layout values and breakpoints consistent with the existing styles and the approved wireframe.
- Decide the smallest suitable locale resource shape and whether shared strings belong in a common dictionary or page-specific groups.
- Use the repository's existing icon/asset conventions; if no icon library exists, prefer a small set of consistent inline SVGs rather than adding a dependency.
- Keep “Ver todos” and the header Projects link pointed to the same full-catalogue destination.
- Confirm internal links and the GitHub Pages fallback after adding the project route.
- Create original vector/illustrative project visuals where the owner has no authentic images to provide.

## Acceptance criteria

- At desktop width, the home page follows the approved reference structure and retains the empty right-side botanical area beside the compact About/Research block.
- At narrow mobile widths, navigation, language/theme switching, image, cards, and text remain usable without horizontal overflow or overlapping decoration.
- Changing PT/EN/KR updates every user-visible string on the home, full-project, and experience pages; the selected language persists after refresh and sets the correct document language.
- The home page shows the three selected featured projects; the Projects navigation and “Ver todos” expose the complete catalogue, including the other existing project records.
- Direct navigation and refresh on the new project route work under the configured GitHub Pages base path.
- The Fogo Cruzado chart, experience timeline, and theme toggle continue to function.
- Images/icons have appropriate alt/ARIA treatment, controls are keyboard accessible, focus is visible, and reduced-motion preferences remain respected.
- Production build succeeds.
