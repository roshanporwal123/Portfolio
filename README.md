# Roshan Porwal — Portfolio

A responsive, dark-themed single-page portfolio built with React, Vite, Tailwind CSS, Framer Motion, and react-icons.

## Setup

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, or preview it locally with `npm run preview`.

## Personalize the portfolio

- Update the name, bio, social URLs, email address, skills, projects, resume path, and verified stats in [`src/data/siteData.js`](./src/data/siteData.js). Replace each `TODO` with accurate information; empty social URLs intentionally show disabled icons.
- Add your portrait at `public/profile.jpg`. Until a photo is present, the hero shows a fallback avatar.
- Add your resume at `public/resume.pdf`. The navbar and hero download links point to this file.
- Each project’s `liveUrl` and `githubUrl` fields are empty placeholders until you add the real links.

The contact form tries `POST /api/contact` first. If that endpoint is unavailable, it opens a prefilled email using the address in `siteData.js`. The form needs no backend when a valid email address is configured.

## Free deployment

### Vercel

1. Push the project to a GitHub repository and import it in Vercel.
2. Keep the default Vite settings: build command `npm run build`, output directory `dist`.
3. Deploy. The static portfolio works without a backend; add an API service and configure a `/api/contact` route if you want server-side form submissions.

### Netlify

1. Push the project to a GitHub repository and create a new site from that repository in Netlify.
2. Set build command to `npm run build` and publish directory to `dist`.
3. Deploy. Configure a Netlify Function and redirect for `/api/contact` only if you want server-side form submissions; otherwise configure the email in `siteData.js` for the mailto fallback.
