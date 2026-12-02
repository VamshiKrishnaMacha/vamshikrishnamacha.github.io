# Vamshi Krishna Macha · AI Engineering Portfolio

The App Router application in this directory is the source for the cinematic portfolio. The legacy root website is a separate release artifact. See [CONTENT_REVIEW.md](../CONTENT_REVIEW.md) for sources, missing links and numerical claims pending evidence.

## Local development

Use Node.js 22 and npm. Run the following from this directory:

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. To verify and preview the production export:

```powershell
npm run lint
npm run typecheck
npm run build
npm start
```

The export preview binds only to loopback at http://127.0.0.1:3000. Set the PORT environment variable to use a different port. `out/` is the only deployment artifact.

## Content and exhibits

- `data/exhibition.ts` holds project walkthroughs, professional history, credentials, research, links and event data.
- `app/page.tsx` renders the main exhibition and `app/projects/[slug]/page.tsx` exports individual case studies.
- `components/exhibition/Exhibit.tsx` serves the poster and walkthrough first. It loads React Three Fiber on request. Procedural scenes run while visible, pause out of view, and render on demand for reduced motion.
- `public/images/optimized/` stores compressed derivatives. The original photographs are retained. The DevFest dialog shows the complete source photograph.
- Add a project with its walkthrough, poster, and an explicit scene implementation. The sitemap follows the project catalog.
- Keep private profile documents out of `public/`. The repository ignores `linkedin-profile.pdf`.

## GitHub Pages release

The manual Pages workflow builds `portfolio/out` and uploads an artifact. Production publishing is restricted to `main` and requires the workflow's deploy option. After release approval, merge the approved change, select **GitHub Actions** in the repository's Pages settings, and run the workflow on `main` with deploy enabled. Confirm the homepage, all five project routes, images, sitemap and robots file from the production domain. If needed, restore the previous branch-based source to use the root site again.
