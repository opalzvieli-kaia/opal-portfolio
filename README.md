# Opal Zvieli · Portfolio

Opal Zvieli is a Data Science and Engineering student at the Technion – Israel Institute of Technology. This portfolio presents six academic projects across AI, data analytics, data engineering, and product design.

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

Open [the local portfolio](http://localhost:3000).

## Production checks

```sh
npm run lint
npm run build
npm start
```

`npm start` serves the production build locally.

## Project files

| Path | Purpose |
| --- | --- |
| `src/app/page.tsx` | Portfolio homepage |
| `src/app/projects/data.ts` | Project records, categories, and external links |
| `src/app/projects/case-studies.ts` | Technical case study content and sources |
| `src/app/projects/media.ts` | Screenshot metadata and project previews |
| `src/app/projects/[slug]/page.tsx` | Individual project pages |
| `public/projects/showcase/` | Public demo screenshots |

## GitHub and Vercel

On Vercel, import the GitHub repository with the Next.js framework preset. Use the repository root and the default install and build commands. Project demos are hosted independently.

Keep the CV and other private source materials in `reference/` or `private/`. Git and Vercel ignore rules exclude those directories, environment files, and common private document and credential formats.
