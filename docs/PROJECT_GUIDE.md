# NESTORA Project Guide

## Overview

NESTORA is a responsive real-estate discovery front page. Visitors can browse sample Bhopal listings, search by requirements, open property details, save favourites and estimate a monthly EMI.

## Technology

| Technology | Use |
| --- | --- |
| React | Renders page sections and updates search, favourites and calculator state. |
| Vite | Runs the development server and builds the production bundle. |
| JavaScript | Filters listings and calculates EMI. |
| CSS | Styles the page and adapts it to smaller screens. |
| GSAP and ScrollTrigger | Animate the hero and reveal sections while scrolling. |
| Lucide React | Provides interface icons. |
| localStorage | Remembers favourite property IDs in the current browser. |

## Code flow

The app starts in src/main.jsx. App.jsx composes the page and owns shared state. Components in src/components render the navigation, hero, listings, modal, planning tools and footer. Sample records live in src/data/properties.js.

The search reads supported terms such as a location, bedroom count, property type, price ceiling and amenities. The search utility filters the sample records in the browser. The saved homes hook stores IDs in localStorage and restores them when the page reloads.

The EMI utility converts the loan amount to rupees, the annual rate to a monthly rate and the tenure to months. It uses the fixed-rate formula P × r × (1 + r)^n / ((1 + r)^n - 1). When the rate is zero, it divides principal by the number of months. The result is an estimate for planning.

## Scope

Listings and prices are illustrative. The current version has no server, database, authentication or AI provider. Search uses JavaScript rules. The page respects the browser's reduced-motion preference.

## Run locally

Install Node.js 18 or newer, then run npm install and npm run dev in the project folder. Vite opens the local page in your browser. Use npm run build to create a production bundle.
