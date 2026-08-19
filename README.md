# Reiji Kurosawa — Portfolio

Personal portfolio site for Reiji Kurosawa, Software Architect, Full-Stack Developer, and AI Engineer.

## Edit content

All personal information, experience, project details, social links, and technology lists live in [`data/portfolio.ts`](data/portfolio.ts).

To enable contact and social links, set:

- `contact.email`
- `contact.github`
- `contact.linkedin`
- `site.url`

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Deploy

The project is ready for Vercel. Set `NEXT_PUBLIC_SITE_URL` to your production domain so Open Graph tags, canonical URLs, and the sitemap use the correct origin.
