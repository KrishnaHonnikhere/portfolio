# Krishna H · AI Engineering Portfolio

A portfolio for Krishna H, AI Engineer at Tatvaops. It includes four project case studies, production experience, technical writing, a résumé, and credentials.

## Stack

Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, self-hosted Geist, and next-themes. The pages are prerendered, project and credential routes use static params, and social cards are generated at build time. The project targets Vercel for production, with Next.js handling responsive image optimization.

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

Both dev and production use Webpack. The Turbopack CSS worker could not bind a local port in the environment used to build and test this overhaul.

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
| `lib/content/profile.ts` | Role, headline, biography, contact details, portrait, and page descriptions |
| `lib/content/experience.ts` | Employment dates, Tatvaops projects, education, and skill groups |
| `lib/content/projects.ts` | Homepage project cards, order, slugs, stacks, and cover images |
| `lib/content/case-studies.ts` | Problem, diagram steps, tradeoffs, evaluation, limitations, next steps, and project links |
| `lib/content/writing.ts` | Published articles and research summary |
| `lib/content/credentials.ts` | Certifications, training, job simulations, and certificate images |
| `lib/content/types.ts` | Content types, including the supported project slugs |

Each project slug needs a matching case study. Use `todo` to record details that need evidence and remove that field after adding the verified content. For the agent-memory article, add a `link` with the published URL and remove its `todo`. Evidence links should point to the exact artifact used to support a claim.

The HTML résumé reads the same content modules. After editing it, open `/resume` on the live site or a production build, print to PDF using the page’s print styles, and replace `public/krishna_resume.pdf`. Turn off browser print headers and footers. If printing locally, check that PDF links do not point to localhost. The current one-page export links to the contact profiles and presents project and credential names as text.

## Deploy on Vercel

1. Connect the repository to a Vercel project with the Next.js framework preset and Node.js 22. Use the default install and build settings so Vercel uses `pnpm-lock.yaml` and the pinned package manager.
2. Set `SITE_URL` to the canonical origin if the default production domain is unsuitable. Otherwise the site uses Vercel’s `VERCEL_PROJECT_PRODUCTION_URL`. Local builds default to `http://localhost:3001`. Preview builds discourage indexing and publish production canonical links.
3. Check the production home, project routes, résumé download, `/sitemap.xml`, and `/robots.txt` after deploying.

The internship letter and joining certificate were removed from the public tree. Their earlier copies remain in Git history. Old Vercel deployments can still serve assets from their own build.

## Content TODOs

- **Profile:** Confirm the production domain, target role titles, and location or remote preferences. The portfolio URL listed on GitHub returned HTTP 404 during this work. Add the graduation month and year.
- **Writing:** Add the public Hashnode URL for “Beyond the Context Window.”
- **Tatvaops:** Confirm which role each named contribution belongs to, your scope of ownership, and what can be shared publicly. For TatvaConnect, add an observable operational outcome. For Quotes-Comparison, confirm the baseline and method for any manual review-time result. For Property Recommender, confirm the audience and how recommendation quality was assessed.
- **Sentio Bot:** Add the retrieval benchmark corpus, query count, relevance labels, cutoff `k`, hit criteria, and retriever configuration. Provide the run behind the reported 98% hit rate, and verify the former résumé’s accuracy and hallucination figures with their rubrics or baselines. Add an observed final-retriever failure and frequency, and a working public demo URL.
- **AI Procurement Price Intelligence:** Document the original dataset provenance and usage terms. Add an observed prediction miss or deployment failure and how it was handled.
- **OCI Prompt Playground:** Describe the architectural alternative considered, prompt suite, model versions, prompt variants, repeat counts, metrics, scoring, and results. Confirm whether agent workflows or token comparisons were run. Add an observed failure and a working public demo URL.
- **Mirage:** Identify your contributions and the flow deployed in the demo. Document the alternatives considered, image count and sources, licensing, evaluation split, configurations and downstream evaluation. Reconcile the demo and paper PSNR results with their artifacts. Add an observed failure and clarify what the prototype showed about model behavior and access control.
