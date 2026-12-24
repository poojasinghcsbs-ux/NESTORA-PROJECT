# NESTORA

NESTORA is a responsive, single-page real-estate discovery demo built with React and Vite. It includes a hero, sample property listings, search, favourites, property details, an EMI estimator and a footer.

## Run locally

Install Node.js 18 or newer. In the project folder, run

~~~bash
npm install
npm run dev
~~~

Vite opens the site in your default browser. If the browser does not open, use the Local URL printed in the terminal. On Windows PowerShell, use npm.cmd in place of npm if script execution is restricted.

To build and preview the production bundle, run

~~~bash
npm run build
npm run preview
~~~

## Project structure

~~~text
src/
  components/     Page sections, cards, navigation and modal
  data/           Illustrative property listings
  hooks/          Saved homes and GSAP motion
  styles/         Responsive styles grouped by section
  utils/          Search and EMI calculations
  App.jsx         Page composition and shared state
  main.jsx        React entry point
  styles.css      Stylesheet imports
public/
  images/         Local sample photography
  favicon.svg     Site icon
~~~

## Current scope

Search uses JavaScript rules against the sample data. Favourites stay in the current browser. The EMI calculator provides a planning estimate. The demo has no backend, database, authentication or AI provider.

Photos are stored locally so the page can display them without an external image service. See [photo sources](docs/PHOTO_SOURCES.md), the [project guide](docs/PROJECT_GUIDE.md) and [interview notes](docs/RECRUITER_QA.md).
