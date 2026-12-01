# Krishna H · AI Engineering Portfolio

A portfolio for Krishna H, AI Engineer at Tatvaops. It includes four project case studies, production experience, technical writing, a résumé, and credentials.

## Stack

Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, self-hosted Geist, and next-themes. The pages are prerendered, project and credential routes use static params, and social cards are generated at build time. It includes an installable PWA manifest and a production-only service worker with an offline fallback. The project targets Vercel for production, with Next.js handling responsive image optimization.

## Run locally

Use Node.js 22 and the pnpm version pinned in `package.json`. If pnpm is unavailable and Corepack is installed, run `corepack enable` once.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Development runs at `http://localhost:3001`. To check and serve a production build:

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start --port 3001
```

Both dev and production use Webpack. The service worker is registered in production builds; use `pnpm build && pnpm start --port 3001` to review installation and offline behavior locally. The Turbopack CSS worker could not bind a local port in the environment used to build and test this overhaul.

Run mobile Lighthouse against the production server. Chrome must be installed for the CLI.

```sh
pnpm dlx lighthouse@13.6.0 http://localhost:3001/ \
  --only-categories=performance,accessibility,best-practices,seo \
  --chrome-flags="--headless" --output=json --output-path=./lighthouse-report.json
```

In the local production build, mobile Lighthouse 13.6.0 scored all 16 pages 99–100 for performance and 100 each for accessibility, best practices, and SEO.

## Edit content

| File | Content |
| --- | --- |
| `lib/content/profile.ts` | Role, home headline, biography, résumé summary, contact details, portrait, and page descriptions |
| `lib/content/experience.ts` | Employment dates, impact statements, education, skills, and achievements |
| `lib/content/projects.ts` | Homepage project cards, order, slugs, stacks, covers, and demo and GitHub links |
| `lib/content/case-studies.ts` | Problem, diagram steps, tradeoffs, evaluation, limitations, next steps, and additional project references |
| `lib/content/writing.ts` | Published articles and research summary |
| `lib/content/credentials.ts` | Certifications, training, job simulations, and certificate images |
| `lib/content/types.ts` | Content types, including the supported project slugs |
| `app/manifest.ts`, `public/sw.js`, `public/offline.html` | PWA identity, cache behavior, and offline fallback |

Each project slug needs a matching case study. Use `todo` to record details that need evidence and remove that field after adding the verified content. For the agent-memory article, add a `link` with the published URL and remove its `todo`. Evidence links should point to the exact artifact used to support a claim.

Project covers live in `public/projects/`. AmazonHelp and Procurement use their public app screens. Mirage compares the original and watermarked samples from its repository. The Sentio illustration was created with built-in ImageGen.

<details>
<summary>Sentio cover prompt</summary>

```text
Use case: stylized-concept. Asset: wide cover art for a technical portfolio case study about Sentio Bot, a retrieval-augmented assistant for electronics documentation. A crisp editorial photograph-like composition showing a real open technical service manual with precise, abstract schematic linework, small teal index tabs, and a dark charcoal compact desktop terminal behind it with a single subtle teal scanline. Emphasize the idea of locating a relevant passage within a real manual. Sharp tactile paper and subtle desk grain, directional daylight, dark ink, ivory paper and restrained teal. High contrast and intentionally practical, no glass bubbles, no holograms, no marketing text, no product brands, no rendered chat bubbles, no legible text or numbers. Main elements should sit across the center band of a wide horizontal frame, 2.45:1 crop-safe. The image illustrates the project and should not mimic any actual product UI.
```

</details>

The HTML résumé reads the same content modules. The home page links to About, Work, Certifications, and Writing sections. To update the downloadable résumé, replace `public/krishna_resume.pdf` with the latest PDF. Review contact details and links before publishing.

## Deploy on Vercel

1. Connect the repository to a Vercel project with the Next.js framework preset and Node.js 22. Use the default install and build settings so Vercel uses `pnpm-lock.yaml` and the pinned package manager.
2. Set `SITE_URL` to the canonical origin if the default production domain is unsuitable. Otherwise the site uses Vercel’s `VERCEL_PROJECT_PRODUCTION_URL`. Local builds default to `http://localhost:3001`. Preview builds discourage indexing and publish production canonical links.
3. Check the production home, project routes, résumé download, `/manifest.webmanifest`, `/sitemap.xml`, and `/robots.txt` after deploying. Install once, open a few pages while online, then check the cached pages and offline fallback without a connection.

The internship letter and joining certificate were removed from the public tree. Their earlier copies remain in Git history. Old Vercel deployments can still serve assets from their own build.

## Content TODOs

- **Profile:** Confirm target role titles and location or remote preferences.
- **Writing:** Add the public Hashnode URL for “Beyond the Context Window.”
- **Tatvaops:** Confirm which role each named contribution belongs to, your scope of ownership, and what can be shared publicly. Verify the résumé-reported 90%+ vehicle-space utilization and approximately 40% manual-processing reduction against their measurement baselines. For PlaceIQ, confirm the audience and how recommendation quality was assessed.
- **Sentio Bot:** Add the retrieval benchmark corpus, query count, relevance labels, cutoff `k`, hit criteria, and retriever configuration. Provide the run behind the reported 98% hit rate, and verify the former résumé’s accuracy and hallucination figures with their rubrics or baselines. Add an observed final-retriever failure and frequency, and a working public demo URL.
- **AI Procurement Price Intelligence:** Document the original dataset provenance and usage terms. Reconcile the résumé-reported $26.19 RMSE with the 26.38 price-unit RMSE recomputed from the published prediction export. Add an observed prediction miss or deployment failure and how it was handled.
- **AmazonHelp LLM Observability:** Add a benchmark for the live semantic retrieval pipeline and a separate evaluation of generated replies.
- **Mirage:** Identify your contributions and the flow deployed in the demo. Document the alternatives considered, image count and sources, licensing, evaluation split, configurations and downstream evaluation. Reconcile the demo and paper PSNR results with their artifacts. Add an observed failure and clarify what the prototype showed about model behavior and access control.
