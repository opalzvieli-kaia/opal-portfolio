# Opal Zvieli · Portfolio

Opal Zvieli is a Data Science and Engineering student at the Technion – Israel Institute of Technology. This portfolio presents six academic projects across AI, data analytics, data engineering, and product design.

Public portfolio: [opalzvieli-kaia.github.io/opal-portfolio](https://opalzvieli-kaia.github.io/opal-portfolio/)

## Features

- Six project pages with category filters and previous and next project navigation.
- Four technical case studies with architecture diagrams, source references, and screenshots from public demos.
- Screenshot galleries with keyboard navigation and focus restoration.
- An interactive data network with keyboard and pointer controls, a pause control, and reduced-motion support.
- Responsive layouts, project metadata, and a custom network favicon.

## Technology stack

- Next.js 16 App Router, React 19, and TypeScript
- CSS for layouts, the design system, and workflow diagrams
- Canvas for the interactive data network, with Lucide icons
- Turbopack for production builds and ESLint for lint checks

## Local development

Use Node.js 20.9 or newer and npm. The portfolio requires no environment variables.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:3000/opal-portfolio/).

## Production checks

```sh
npm run lint
npm run build
```

The build exports the static website into `out/`. To preview the export with the same base path used on GitHub Pages, mount it at `/opal-portfolio/` and serve that directory with a static web server. For example, with Python 3:

```sh
preview_dir=$(mktemp -d)
ln -s "$PWD/out" "$preview_dir/opal-portfolio"
python3 -m http.server 3000 --bind 127.0.0.1 --directory "$preview_dir"
```

Open [the static preview](http://localhost:3000/opal-portfolio/) and stop the server with Ctrl+C.

## Project files

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Portfolio homepage |
| `src/app/projects/data.ts` | Project records, categories, and external links |
| `src/app/projects/case-studies.ts` | Technical case study content and sources |
| `src/app/projects/media.ts` | Screenshot metadata and project previews |
| `src/app/projects/[slug]/page.tsx` | Individual project pages |
| `public/projects/showcase/` | Public demo screenshots |

## GitHub Pages deployment

1. Open the repository’s [Pages settings](https://github.com/opalzvieli-kaia/opal-portfolio/settings/pages).
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open [Deploy portfolio to GitHub Pages](https://github.com/opalzvieli-kaia/opal-portfolio/actions/workflows/pages.yml), select **Run workflow**, choose **main**, and select **Run workflow** again.

The workflow builds and deploys `out/` on every push to `main`. The portfolio uses the `/opal-portfolio` base path and exports all six project pages as directory indexes.

Keep the CV and other private source materials in `reference/` or `private/`. Git ignores those directories, environment files, and common private document and credential formats. The deployment artifact contains only the static export.
