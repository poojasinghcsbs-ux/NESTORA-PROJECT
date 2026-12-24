# NESTORA Project Guide

## Overview

NESTORA is a responsive, single-page real-estate discovery demo. Visitors can browse sample Bhopal listings, search by requirements, open property details, save favourites and estimate a monthly EMI.

## Technology

| Technology | Use |
| --- | --- |
| React | Renders page sections and updates search, favourites and calculator state. |
| Vite | Runs the local development server and creates the production bundle. |
| JavaScript | Filters listing data and calculates EMI. |
| CSS | Styles the page and adapts it to smaller screens. |
| GSAP and ScrollTrigger | Animate the hero and reveal sections while scrolling. |
| Lucide React | Provides interface icons. |
| localStorage | Remembers favourite property IDs in the current browser. |

## How the page works

The app starts in `src/main.jsx`. `src/App.jsx` contains the navbar, hero, listing cards, property detail modal, approach section, EMI widget and footer. The sample records live in `src/data/properties.js` and the styles live in `src/styles.css`.

The search reads supported terms such as a location, bedroom count, property type, price ceiling and one amenity. It filters the sample records in the browser and displays matching cards. Favourite IDs are saved in localStorage and restored when the page reloads.

The EMI widget converts the loan amount to rupees, the annual rate to a monthly rate and the tenure to months. It uses the standard fixed-rate formula `P × r × (1 + r)^n / ((1 + r)^n - 1)`. When the rate is zero, it divides principal by the number of months. The result is an estimate for planning.

## Scope

The listings are illustrative. This version has no server, database, authentication or AI provider. Search uses JavaScript rules. A future version can add an API, persistent accounts and validated AI search.

## Run locally

Install Node.js 18 or newer, then run `npm install` and `npm run dev` in the project folder. Use `npm run build` to create the production bundle. Remote fonts and photographs require an internet connection.
