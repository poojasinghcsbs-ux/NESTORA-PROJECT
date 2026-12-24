# NESTORA

NESTORA is a responsive, single-page real-estate discovery front page. It gives buyers a calm way to browse sample homes, search by simple requirements, save favourites and estimate a home-loan EMI.

## What is included

- Responsive navbar, hero, property cards, product story, planning tools, call to action and footer.
- Keyword and rule-based search for location, bedrooms, property type, listing type, budget and selected amenities.
- Property detail modal with sample facts and amenities.
- Favourites saved in browser `localStorage`.
- EMI estimate calculated in JavaScript from principal, annual rate and tenure.
- GSAP and ScrollTrigger entrance/reveal animations, with a reduced-motion preference check.
- Eight illustrative sample listings for Bhopal.

This is a front-end demo. It does not include a server, database, login, real agent enquiries or an AI provider. Search uses ordinary JavaScript rules; the Sparkles icon is visual and does not indicate an AI integration.

## Run locally

Install Node.js 18 or newer, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production bundle:

```bash
npm run build
npm run preview
```

The app uses Google Fonts and property photography hosted by Unsplash, so those assets need an internet connection. The rest of the interface and demo logic runs in the browser.

## Main files

- `src/App.jsx` — single-page sections, search, favourites, property modal and EMI widget.
- `src/data/properties.js` — sample property records and price formatting.
- `src/styles.css` — design system, layout, mobile breakpoints and reduced-motion styles.
- `src/main.jsx` — React entry point.
- `vite.config.js` — Vite and React plugin configuration.

See [`docs/PROJECT_GUIDE.md`](docs/PROJECT_GUIDE.md) for the feature flow and technical explanation, and [`docs/RECRUITER_QA.md`](docs/RECRUITER_QA.md) for a short interview pitch and honest answers about scope.
