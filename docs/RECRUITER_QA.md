# NESTORA Interview Notes

## Short introduction

NESTORA is a responsive real-estate discovery front page built with React and Vite. Visitors can search sample listings, open a property summary, save favourites in their browser and estimate a home-loan EMI. JavaScript handles the search and calculation, CSS handles responsive layouts, and GSAP with ScrollTrigger handles section animations. The current version is a front-end demo with illustrative data.

## Common questions

### How does search work?

The app reads supported terms from the search phrase and filters the local listing array. It understands sample locations, bedrooms, property types, price ceilings and selected amenities. The current search uses JavaScript rules and does not call an AI model.

### How are favourites saved?

React updates the heart state immediately and stores property IDs in browser localStorage. The app restores those IDs on reload. They remain in that browser.

### How is EMI calculated?

The widget converts the annual interest rate to a monthly rate and the loan tenure to months, then applies the standard fixed-rate EMI formula. A zero interest rate is handled by dividing principal by months.

### Why use React and Vite?

React keeps the page sections and interactive state manageable. Vite runs a local development server and produces the build bundle.

### How does the page support mobile users?

CSS breakpoints stack the layout, resize cards and expose a mobile menu. The app also checks the reduced-motion preference before starting GSAP animations.

### What would you build next?

I would add a listing API and database, user accounts, persistent shortlists and agent workflows. I would then add server-side validation for any AI search integration.
