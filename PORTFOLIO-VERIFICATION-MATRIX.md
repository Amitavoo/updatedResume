# Amitava Mondal — The Series / Verification Matrix

Use this matrix as the acceptance source when reviewing the portfolio. The user-provided `Portfolio_series` repository is a visual reference for a cinematic, streaming-inspired portfolio; its code, personal details, and assets are not copied.

## Result labels

- **PASS** — observed working in the target runtime, with a recorded check/evidence.
- **FAIL** — observed defect or a specified behavior is absent/broken.
- **NOT IMPLEMENTED** — the brief requires it, but the implementation has no such feature.
- **BLOCKED** — verification could not be performed due to an external constraint; state what is needed.
- **NOT APPLICABLE** — the requirement does not apply to the chosen implementation.

Static inspection can establish structure and asset references, not runtime behavior. Mark items only after checking them in the browser.

## Portfolio requirements

### Visual direction

- Cinematic black-and-red visual identity with large editorial typography.
- The opening area introduces Amitava, uses the supplied portrait, and leads into an Originals-style project catalog.
- Project cards feel like individual titles in a portfolio series; styling is original and does not reuse the reference site's source code or personal assets.
- Responsive layouts retain readable type and do not clip the hero, portrait, project titles, or controls.

### Project content

- The catalog contains exactly these three projects: **Cartograph**, **Kix**, and **Movie Recommendation System**.
- No other project cards, experiments, or invented project records appear anywhere on the page.
- Cartograph and Kix descriptions, stacks, images, and links must be added only after the user supplies or verifies them.
- Movie Recommendation System may describe the user's stated TF-IDF/cosine-similarity pipeline, FastAPI backend, Streamlit interface, and TMDB metadata integration.
- The project list is the single data source for both the hero selection and full Originals catalog.

### Sections and interactions

- Navigation links reach the Pilot/About, Originals, Toolkit, Journey, and Finale/Contact sections.
- Mobile navigation opens, closes, reports its state accessibly, and its links work.
- The Explore command palette opens with Ctrl/Cmd+K or J, filters entries, supports arrow keys and Enter, closes with Escape, and restores focus.
- The portrait response is subtle and turns off under reduced-motion preferences.
- LinkedIn and GitHub actions lead to the user's supplied profiles.

### Accessibility and runtime

- Semantic landmarks, one clear H1, coherent heading order, meaningful portrait alt text, keyboard focus, and reduced-motion handling.
- No horizontal overflow or unreadable card text at desktop and mobile widths.
- Browser console has no new uncaught errors; required local assets load successfully.

## Required report

Report PASS, FAIL, NOT IMPLEMENTED, BLOCKED, and NOT APPLICABLE counts. Include requirement, result, and observed evidence. Separate source inspection from visual/runtime checks. State the tested build, browser/device, viewport, and any remaining unverified items.
