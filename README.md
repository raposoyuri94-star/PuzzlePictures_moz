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

Four website photos use cleaned copies in `puzzle-pictures/public/assets/photos/`: `portrait-coral-clean.jpg`, `portrait-denim-clean.jpg`, `studio-closeup-clean.jpg` and `studio-blue-clean.jpg`. The built-in image editor repaired the areas occupied by Instagram arrows and pagination dots. Only those small repaired regions were applied to the original photographs; the original uploads and unedited JPEGs are preserved. Prompt used for each image: "Remove ONLY the Instagram UI baked into this screenshot: any circular next/previous arrow button at the right edge (including a partially visible white circle), and any small white/grey carousel pagination dots at the very bottom. Reconstruct only the small background pixels hidden by these controls. Keep the original photo's composition, crop, subject identity, face, expression, hair, clothing, pose, lighting, colours, texture and all other photographic details unchanged. Do not retouch or enhance the person. No text, new objects or UI."

## Photographer introduction

The “O fotógrafo” navigation link opens a dedicated introduction before the booking section. Add the name, biography and portrait filename in `puzzle-pictures/src/Photographer.tsx`. Place the portrait in `puzzle-pictures/public/assets/photos/`. Until those fields are filled, the section displays a camera illustration and an introduction marked as coming soon.

## Languages

The header's English/Português button switches the full site between Portuguese and English and remembers the choice in this browser. Portuguese is the default. The switch preserves entered form values and gallery state; dates and the prepared WhatsApp message use the selected language. Visitor-entered text is preserved as written. UI translations are in `puzzle-pictures/src/translations.ts`; the photographer's Portuguese and English biographies are in `Photographer.tsx`. The document language and description also follow the selected language.

## Booking requests

The responsive booking form collects a name, service, preferred date, location and optional notes. Clients review the request, then open WhatsApp with the details prefilled. The client must send the message and the agency must confirm availability; the form does not reserve dates or store requests on a server.

The photographer's confirmed WhatsApp number is configured in `puzzle-pictures/src/Booking.tsx`. A direct WhatsApp contact link and the Instagram profile are also available beside the form.

## GitHub Pages

Pushes to `main` build and deploy the website through `.github/workflows/deploy-pages.yml`. The workflow installs from the root lockfile, checks TypeScript, builds Vite and publishes `puzzle-pictures/dist`.

In repository Settings > Pages, the source must be **GitHub Actions**, not a branch or `/docs`. Relative asset paths support the project URL at https://raposoyuri94-star.github.io/PuzzlePictures_moz/.
