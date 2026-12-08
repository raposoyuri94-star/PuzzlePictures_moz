# Puzzle Pictures

Photography agency landing page, written in Portuguese.

Run `npm run dev` from the repository root, then open http://localhost:3000.
No dependency installation is required. Run `npm run check` to check the JavaScript syntax.

## Files

- `puzzle-pictures/dist/`: deployable website, styles and browser JavaScript.
- `puzzle-pictures/dist/assets/photos/`: website photography.
- `puzzle-pictures/references/screenshots/`: original user-supplied photographs; preserved as provided.
- `puzzle-pictures/server.mjs`: local development server.

The portfolio uses all eight user-supplied photographs, exported as optimized JPEGs with descriptive filenames in `dist/assets/photos/`. The original PNGs are preserved in `references/screenshots/`. Earlier Fancy Africa photographs remain available in the assets folder but are not displayed.

The gallery supports category filters, keyboard navigation with the left/right arrow keys, swipe navigation on touch devices, and Escape to close. Services update their preview photograph when expanded.
