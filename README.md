# Sakthivel S — Portfolio

Personal portfolio of **Sakthivel S**, Full Stack Developer with a Frontend & UI/UX focus.

🌐 **Live:** [iamsakthi.in](https://iamsakthi.in)

## Tech stack

- **React 19** + **TypeScript**
- **Vite 6** for dev server and builds
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router 7** for the home and Product Lab routes
- Hosted on **Netlify** (see `public/_redirects`)

## Getting started

```bash
npm install
npm run dev       # starts Vite on http://localhost:3000
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

## Project structure

```
├── App.tsx              # Routes: /, /product-lab/, /product-lab/:id
├── index.tsx            # App entry, router + global styles
├── index.html           # SEO meta, Open Graph, structured data, analytics
├── constants.ts         # Site content: about text, projects, experience, skills
├── types.ts             # Shared TypeScript types
├── pages/               # Home, Product Lab list, Product detail
├── components/          # Navbar, cards, sections, footer
└── public/              # Static assets: photos, favicons, sitemap, robots, redirects
```

Most text on the site lives in `constants.ts` — edit content there rather than in the components.

## License

[MIT](LICENSE) © 2026 Sakthivel S
