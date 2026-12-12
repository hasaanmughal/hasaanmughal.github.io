# Portfolio SEO

The canonical site is **https://hasaanmughal.github.io/**. The sitemap lists `/` and `/about/`. Keep this domain consistent if you later move to a custom domain.

## Build and validation

Run `npm run build` from the repository root. The frontend build generates static HTML for the home and About pages, hydrates it with React, and automatically checks metadata, canonical URLs, JSON-LD, headings, duplicate IDs, asset paths, robots, sitemap, and the 404 page. Run `npm run lint --prefix frontend` for lint checks.

The existing GitHub Actions workflow builds and deploys `frontend/dist` when changes reach `main`. `/about/index.html` gives the About page a real static URL on GitHub Pages. `404.html` is a separate non-indexable error page. `.nojekyll` preserves Vite's static output.

## Maintain content

- Edit page titles, descriptions, canonical origin, and identity schema in `frontend/src/data/seo.js`. The build uses the same metadata as client navigation.
- Edit projects and their descriptions in `frontend/src/data/projects.js`. They appear in HTML immediately and supply the homepage's CreativeWork list.
- Edit education and biography in `frontend/src/data/bioContent.js`. Keep claims accurate and add real project outcomes or case studies as they become available.
- Keep public profile links consistent. The GitHub identity used is `hasaanmughal`, matching the portfolio domain and existing About-page profile.
- The social preview is `frontend/public/previewimage.png`; its recorded dimensions match the file. Update the image metadata in `frontend/index.html` if replacing it.
- GitHub Pages uses local projects without requesting a nonexistent API. For an API deployment, set `VITE_API_BASE_URL` to an API base ending in `/api`; `/projects` is appended. Development defaults to the existing Vite `/api` proxy.

## After deployment

1. Add or open the URL-prefix property `https://hasaanmughal.github.io/` in [Google Search Console](https://search.google.com/search-console). An existing verification HTML file is preserved in `frontend/public`; it only works for its associated account.
2. Submit `https://hasaanmughal.github.io/sitemap.xml`, inspect both URLs, and request indexing if needed. Check that Google's selected canonical matches each page's canonical URL.
3. Validate the published HTML with [Schema Markup Validator](https://validator.schema.org/) and inspect the profile page with [Rich Results Test](https://search.google.com/test/rich-results). Valid schema does not guarantee a special search appearance.
4. Run [PageSpeed Insights](https://pagespeed.web.dev/) against both live pages, especially on mobile. Use measured results to prioritize further image compression, responsive formats, JavaScript splitting, and animation changes.
5. Link this portfolio from your actual GitHub and LinkedIn profiles and other relevant profiles you control. Publish specific case studies with your role, technical decisions, screenshots, and verified outcomes.

Indexing and ranking depend on search engines and external signals. Local build checks do not measure live Core Web Vitals or guarantee rankings.
