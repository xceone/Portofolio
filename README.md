# Clarisa portfolio

## Development

Use Node.js 22.20 or compatible and pnpm 10.34.3. Run these commands in the extracted directory.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. `pnpm exec tsc --noEmit` checks types and `pnpm build` creates the production site in `dist/`. For hosting, serve the production folder with a rewrite to index.html for deep links. The original Figma Make configuration is included.

## Editing the site

- The masthead, footer and navigation live in `src/components/layout`. Typography, theme colors and shared layout live in `src/index.css`. DM Sans and Instrument Serif are bundled locally with their licenses.
- The hero in `src/components/hero` uses a procedural Three.js model. Move the pointer, drag or use the arrow keys while the canvas is focused. Double-click, press Home or use the reset control to restore its pose. Wireframe displays the outer shells of the model.
- The production site only loads the 3D bundle for eligible desktop devices with WebGL 2, OffscreenCanvas, worker support and a fine pointer. A transparent 70 KB WebP image covers mobile, reduced motion, data saving, limited hardware, unsupported graphics and context loss. Rendering pauses in hidden tabs and off screen. The frame targets are 30 at rest and 60 during interaction.
- `src/data/projects.ts` holds project descriptions, media and editorial order. `src/pages/ProjectCase.tsx` omits unfinished fields. The two diagrams are illustrations of the project ideas. The personal portfolio image is a capture of this site.
- The custom desk illustration is in `src/components/about/Desk.tsx`. The text and layout for each section live under `src/components/sections`. The toolkit, experience notes and profile are editable under `src/data`.
- Visit `/design-system` to see the mark, color palette, typography and interactions.

## Motion and performance

- `src/motion.css` defines the hero entrance, hover and focus feedback, and page transitions. `src/lib/motion.ts` uses a shared IntersectionObserver for one-time reveals. Add `ref={reveal}` to a new block to opt it in.
- Section links use a short, distance-based easing curve in `src/lib/scroll.ts`. Touch, wheel and keyboard input interrupt the animation. Browser scrolling stays native. React Router restores the previous scroll position on Back and Forward.
- Supported browsers pair visible gallery artwork with the case image during page transitions. Other browsers get a short entrance. The reduced-motion preference disables the entrances, scrolling animation, transitions and live sculpture.
- `src/components/hero/player.ts` handles input and pacing. The scene in `studio.ts` runs in a dedicated worker that receives at most one frame at a time. Deploy the generated worker asset alongside the rest of `dist/assets`. If your host sets a Content Security Policy, allow same-origin workers.

## Before publishing

The supplied contact address and social profile URLs are examples. Replace them in `src/data/profile.ts` to display them. Without a delivery endpoint or actual address, the form copies a local draft. With an address only, it opens an email draft in the visitor's mail app. To enable direct delivery, set `VITE_CONTACT_ENDPOINT` before building. The public endpoint must accept JSON POST requests with name, email, subject and message. Do not put secrets in this variable.

The CV in `public/clarisa-cv.pdf` is the original supplied file. Review it, the first-person copy, project notes, availability and contact details before publishing. Sample activity, unfinished dates, unconfirmed statuses and placeholder credentials are excluded from the pages.

