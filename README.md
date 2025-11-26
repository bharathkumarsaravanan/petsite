# PetAtlas · Astro + Tailwind

Modern pet adoption microsite with content collections, Tailwind-powered layout, and Netlify-friendly inquiry flows.

## Stack

- [Astro 5](https://astro.build/) w/ islands only where needed
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Markdown content collections for pets + blog posts (`astro:content`)

## Structure

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/        # Nav, footer, cards
│   ├── content/
│   │   ├── blog/*.md      # Field notes posts
│   │   └── pets/*.md      # Adoption profiles
│   ├── layouts/Layout.astro
│   ├── pages/             # index, gallery, blog, contact
│   ├── styles/global.css  # Tailwind + custom theme
│   └── env.d.ts           # Astro content typing
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Content authoring

### Pets (`src/content/pets/*.md`)

Frontmatter schema: name, species, breed, age, size (`Small|Medium|Large`), gender, location, intakeDate, adoptionStatus (`available|pending|fostered`), temperament[], tags[], heroImage (URL or /path), optional gallery[], description, featured, fee.

### Blog (`src/content/blog/*.md`)

Frontmatter schema: title, description, publishDate, author, optional coverImage, tags[], featured, draft.

Run `npm run dev` to get hot-reloading when editing markdown. New entries automatically surface across pages through `getCollection`.

## Commands

| Command         | Description                         |
| -------------- | ----------------------------------- |
| `npm install`  | Install dependencies                |
| `npm run dev`  | Start dev server (default: 4321)    |
| `npm run build`| Production build to `dist/`         |
| `npm run preview` | Preview the production build     |

## Deployment notes

- Static output; deploy to any static host (Netlify, Vercel, Cloudflare).  
- Contact + newsletter forms include `data-netlify="true"` hooks—no JS required.  
- Remember to set `SITE` env var or `site` in `astro.config.mjs` for accurate canonical URLs once deployed.
