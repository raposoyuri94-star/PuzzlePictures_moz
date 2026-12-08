# Puzzle Pictures

Photography agency landing page, written in Portuguese, built with React, TypeScript and Vite.

Run `npm install` once from the repository root. Run `npm run dev`, then open http://localhost:3000.
Run `npm run check` for strict TypeScript checks. Run `npm run build` to type-check and build the production site, then `npm run preview` to serve the production build.

## Files

- `puzzle-pictures/src/`: React components, typed photograph data and styles.
- `puzzle-pictures/index.html`: Vite entry document and browser metadata.
- `puzzle-pictures/public/assets/photos/`: website photography.
- `puzzle-pictures/references/screenshots/`: original user-supplied photographs; preserved as provided.
- `puzzle-pictures/dist/`: generated production output, excluded from Git. Deploy this directory after running the build.

The portfolio uses all eight user-supplied photographs, exported as optimized JPEGs with descriptive filenames in `public/assets/photos/`. The original PNGs are preserved in `references/screenshots/`. Earlier Fancy Africa photographs remain available in the assets folder but are not displayed.

The gallery supports category filters, keyboard navigation with the left/right arrow keys, swipe navigation on touch devices, and Escape to close.
