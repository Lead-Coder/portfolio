# Madhukar Pai · Engineering portfolio

Phase 2 expands the frontend-only React portfolio with a procedural engineering sculpture, spatial project exhibition, and deterministic engineering demos.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

## Explore

- Drag the Engineering Universe to inspect it. Scroll to watch its component positions separate, or switch to Blueprint. Module controls filter the project index.
- Switch between Exhibition and Collection on Projects. The view is remembered in the current browser session.
- In the trade demo, send a valid or invalid trade, simulate a dead-letter event, and replay it. The meeting demo models task dependencies, DocuConflict compares sample clauses, and API Guardian illustrates a fixed-window quota.
- Press Ctrl+K or Cmd+K for commands. The same palette is available from the navigation.
- The 3D scenes use a lazy shared renderer with bounded pixel ratio and pause offscreen. Mobile, reduced-motion and WebGL fallback use responsive diagrams and equivalent project or module buttons.

## Customize

- `src/data/profile.ts` holds contact, résumé, portrait, bio, experience, achievement, education and skills. Add files under `public/` and reference them with paths such as `/resume.pdf`. Configure a real email to enable copying it and opening mail drafts.
- `src/data/projects.ts` holds project claims, categories, verified repository links, optional demos and screenshots, architecture stages and case-study sections. Keep slugs unique and stable.
- `src/components/demos.tsx` holds deterministic sample data. These simulations do not call the projects’ systems or produce project benchmarks.
- `src/styles.css` and `src/phase-two.css` hold the visual system. Replace `public/social-preview.png` to change the sharing image.

The trade confirmation capstone is academic and includes controlled synthetic testing. The meeting project is presented as proposed scope pending implementation evidence. Project visuals are conceptual until a screenshot is configured.

## Deploy

Choose the Vite preset on Vercel or use `npm run build` and publish `dist` on Netlify. Set the `SITE_URL` build environment variable to the final HTTPS origin. The build generates dedicated metadata documents for case studies and primary pages, plus canonical URLs, a sitemap and a robots sitemap directive when the origin is configured. Netlify’s fallback rule and Vercel’s routing support direct SPA URLs.

The contact form validates in the browser. Once configured, it prepares a mail draft in the visitor’s email client.

