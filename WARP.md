# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This repository contains a static, single-page portfolio website implemented with plain HTML, CSS, and JavaScript. There is no build system, package manager configuration, or test framework defined; the site runs directly in the browser using the files in the project root:

- `index.html` – main document structure and content sections (hero, about, projects, contact, footer).
- `styles.css` – global theme variables and layout/typography styles for all sections and components.
- `script.js` – small amount of client-side behavior for rendering projects and setting the footer year.

## Development and Commands

There are currently **no npm scripts or other CLI-based build, lint, or test commands** configured for this project. The site is served as static assets.

### Run the site locally

To work on the site, you only need to serve or open `index.html`:

- Easiest option: open `index.html` directly in a browser (double-click or `File > Open`).
- For a more realistic environment (and to avoid any issues with `file://` URLs), run a simple static server from the project root. For example, if the relevant tools are installed:
  - Using Node.js: `npx serve .`
  - Using Python 3: `python -m http.server 8000`

After starting a server, open `http://localhost:<port>` in your browser.

### Build, lint, and tests

Because there is no tooling configured yet:

- **Build**: not applicable – there is no bundler or build pipeline.
- **Lint**: not applicable – no linter (ESLint, Stylelint, etc.) is configured.
- **Tests**: not applicable – no automated test framework or test files are present.

If you introduce a package manager (e.g., `package.json`) and add scripts for building, linting, or testing, update this section with the appropriate commands (including how to run a single test file or test case) so future Warp sessions can use them directly.

## High-Level Architecture and Structure

At a high level, the architecture is intentionally minimal and split across three layers:

1. **Markup (HTML)** – `index.html`
   - Defines the main sections of the page:
     - `header.hero` with `.hero-content` (primary name/title, subtitle, CTA buttons linking to `#projects` and `#contact`).
     - `section#about` for a short bio/description.
     - `section#projects` containing an empty `div#projects-grid` where project cards are inserted dynamically.
     - `section#contact` with mailto link and generic contact text.
     - `footer.footer` with `span#year` where the current year is injected.
   - The HTML relies on semantic IDs and classes (`hero`, `section`, `grid`, `card`, `tag`, etc.) that are styled and/or targeted by CSS and JS.

2. **Presentation (CSS)** – `styles.css`
   - Uses CSS custom properties (`:root { --bg, --accent, --text, ... }`) to define the visual theme and make it easy to adjust colors globally.
   - Defines layout and responsive behavior:
     - `.hero` sets the main viewport-height hero section with centered content.
     - `.section` styles shared padding/background for each content block and alternates backgrounds with `:nth-of-type(even)`.
     - `.grid` sets up a responsive card grid using `repeat(auto-fit, minmax(...))`.
   - Encapsulates visual components:
     - `.btn`, `.btn.primary`, `.btn.secondary` for primary/secondary call-to-action buttons.
     - `.card`, `.card-title`, `.card-tags`, `.tag` for the project cards rendered from JavaScript data.
     - `.footer` for the bottom bar and small-print text.
   - Includes a small media query for mobile (`@media (max-width: 640px)`) to stack hero buttons vertically.

3. **Behavior (JavaScript)** – `script.js`
   - Contains a `projects` array of plain objects, each with `title`, `description`, and `tags`. This acts as the single source of truth for the featured projects displayed in the `#projects` section.
   - `renderProjects()`:
     - Selects `#projects-grid`.
     - Maps over `projects` to generate HTML strings for `.card` elements, including a nested list of `.tag` elements for each project tag.
     - Sets `grid.innerHTML` to the joined result, effectively rendering all projects into the DOM.
   - `setYear()`:
     - Selects `#year` in the footer and sets its `textContent` to the current year (via `new Date().getFullYear()`).
   - On `DOMContentLoaded`, the script calls both `renderProjects()` and `setYear()` so that the content and year are initialized as soon as the document is ready.

This minimal separation (HTML structure, CSS styling, JS behavior) is the core architectural idea of the project. Any future enhancements (animations, new sections, theme toggles, or migration to a framework like React) should preserve or carefully evolve this separation and update this file to document any new entry points, build tools, or testing setup.
