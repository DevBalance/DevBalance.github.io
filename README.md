# DevBalance

React + Vite + Tailwind website, deployed from `main` through GitHub Actions.

Run `npm ci`, `npm run dev` (Node 22). Build with `npm run build`; preview with `npm run preview`. With preview running, run `npm test` for desktop/mobile Playwright and axe accessibility checks (installed Chrome required).

English homepage copy lives in `src/content.json` and `src/main.jsx`. The original bilingual homepage remains archived in `src/original-home.html`; do not run the old extraction script against the new content. The homepage retains the `dev` design, with three service pillars and the product gallery below client testimonials.

Product and guide pages are served from `public/`; root HTML copies are kept in sync for legacy hosting. The former Czech guide URL redirects to the English guide. The homepage does not load Bootstrap or the old JavaScript.

The product gallery uses supplied English application screenshots, selected manually with the three tabs. Contact details are encoded and revealed on request, which deters basic scraping only and does not provide secrecy or protection against browser automation. No contact backend was added.

## GitHub Pages

Pages uses GitHub Actions (`.github/workflows/deploy.yml`). Every push to `main` installs dependencies with `npm ci`, builds with `npm run build`, and deploys only `dist/`. Node 22 and base `/` support the custom domain and organization github.io URL. `public/CNAME` preserves the domain. Do not publish the repository root: its `index.html` references JSX source that requires the Vite build. For local checks, use `npm run preview` rather than opening HTML through `file://`.

Legacy template attribution remains on the preserved product/guide pages. No analytics or new cookies are introduced. Legal policy copy was not supplied and has not been invented.
