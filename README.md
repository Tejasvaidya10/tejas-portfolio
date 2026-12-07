# Tejas Vaidya Portfolio

A small Vite + React site. All content lives in `src/data.js`; no component code needs to change to edit text, projects or links.

The previous static version (in-browser Babel) is kept in `legacy/` for reference and rollback. It is not part of the build.

## Edit content

Open `src/data.js`:

| What | Where |
|---|---|
| Name, headline, roles, status, email, links | top of the file |
| Experience (bullets and stack chips) | `experience` |
| Education and certification | `education`, `certifications` |
| Projects (card, panel, Problem/Approach/Result readouts, stack) | `projects`; `id` becomes the URL `/work/<id>` |
| Toolkit pills | `skills`; a pill is clickable when some project or role lists it in `stack` |
| Medium posts | `medium.posts` |

Rules: no em dashes, no numbers that the project write-ups don't support, no repo names in project titles.

Files: portrait in `public/portrait.webp` and `public/portrait.jpg`, resume in `public/uploads/Tejas_Vaidya_Resume.pdf`, link preview image in `public/og.png`.

## Run locally

```
npm install
npm run dev        # local server with hot reload
npm run build      # production build into dist/
npx vite preview   # serve dist/ locally
```

`npm run build` also writes a static page for each project at `dist/work/<id>/index.html` (own title, description, og tags and canonical URL), plus `sitemap.xml` and `robots.txt`.

`npm run build:preview` makes a single-folder version with `#work-<id>` links, used only for private previews.

## Deploy (Vercel)

`vercel.json` sets the framework to Vite, the build command to `npm run build` and the output folder to `dist`, so Vercel builds the site on every deploy. Unknown paths fall back to `index.html`.

After a deploy, check each `/work/<id>` link in LinkedIn Post Inspector so the previews refresh.

Rollback: redeploy the previous build from the Vercel dashboard.
