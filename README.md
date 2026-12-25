# NESTORA

A responsive real-estate discovery homepage built with React, Vite, CSS, Lucide React and GSAP. The design uses a full-width property photograph with a dark overlay and translucent navigation.

## Run locally

Install Node.js 18 or newer. Open the project folder in VS Code and run

    npm install
    npm run dev

Open the Local URL printed by Vite. On Windows, use npm.cmd if PowerShell blocks npm scripts.

For a production build and preview, run

    npm run build
    npm run preview

## Features

- Browse featured homes and search by location, budget, type and supported phrases.
- Open property details, save favourites and compare up to three homes.
- Explore Bhopal, Indore and Pune, estimate EMI and save a visit reminder.
- Create a local demo profile and save a property draft.

## Structure

    src/
      components/   Navigation, hero, cards, sections, footer and dialogs
      data/         Sample properties and locations
      hooks/        Browser storage and page animation
      styles/       Section styles and responsive breakpoints
      utils/        Search filtering and EMI calculation
      App.jsx       Shared state and page composition
      main.jsx      React entry point
      styles.css    Style imports
    public/
      reference/    Illustrative crops from the supplied design reference
      images/       Local sample photographs
    docs/           Project guide, interview notes and photo sources

## Scope

This is a front-end portfolio demo. Listings and prices are illustrative. Search uses JavaScript rules, and favourites, profile, drafts and reminders stay in the current browser. There is no backend, authentication service, live listing feed or AI provider. Visit reminders do not contact an agent.

See docs/PROJECT_GUIDE.md and docs/RECRUITER_QA.md for implementation details.
