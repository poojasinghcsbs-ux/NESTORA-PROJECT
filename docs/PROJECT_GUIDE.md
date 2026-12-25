# NESTORA Project Guide

## Purpose

NESTORA is a single-page real-estate discovery experience. Visitors can explore illustrative homes, narrow results, save a shortlist and use planning tools. The design uses warm colours, serif headings and a dark translucent navigation bar.

## Technology

| Technology | Role |
| --- | --- |
| React | Renders components and manages interactive state. |
| Vite | Runs the development server and builds the production bundle. |
| JavaScript | Filters sample listings and calculates EMI. |
| CSS | Styles the page and adapts it to desktop and mobile. |
| Lucide React | Supplies interface icons. |
| Anime.js | Splits the hero heading into words for a short animation, with an accessible text clone. |
| GSAP and ScrollTrigger | Animate sections as they enter the viewport. |
| localStorage | Keeps favourites, drafts, the demo profile and visit reminders in the browser. |

## How the code works

1. src/main.jsx mounts the React app.
2. src/App.jsx assembles the page and owns search, display and dialog state.
3. Components in src/components render the navigation, hero, listings, discovery panel, locations, planning tools and footer.
4. Sample properties and locations are defined in src/data.
5. The search utility reads supported words such as a city, BHK count, property type, budget ceiling and amenities. It filters the local array alongside the selected dropdown filters.
6. The storage hook reads and writes browser data. Changes to favourites update the cards immediately.
7. The EMI utility calculates a fixed-rate monthly payment using principal, monthly interest and number of months. A zero interest rate is handled by dividing principal by months.
8. The hero text hook uses Anime.js splitText with accessible set to true. An IntersectionObserver replays the staggered word highlight whenever the heading returns to view. The original text is restored on cleanup, and reduced motion skips the animation.

## User interactions

- Search and location cards show matching listings. The listing section can also show all homes or saved homes.
- A property card opens details, where users can save the home or create a visit reminder.
- Compare Properties displays selected facts for up to three homes.
- Estimate Your EMI recalculates as the loan amount, rate or tenure changes.
- Login creates a local display-name profile. List a Property saves a draft locally.
- Navigation collapses into a menu on smaller screens. Motion is reduced when the browser requests reduced motion.

## Scope and limitations

Listings, prices and property details are illustrative. Search is rule-based and has no external AI service. Profiles are not authenticated, drafts are not published, and reminders do not contact agents. There is no backend or database. Clearing this site's browser storage removes local data. EMI results are planning estimates.

## Run and build

From the project folder, run npm install followed by npm run dev. Open the Local URL shown in the terminal. Run npm run build to create the production bundle and npm run preview to preview it. On Windows, npm.cmd can be used if PowerShell blocks npm scripts.
