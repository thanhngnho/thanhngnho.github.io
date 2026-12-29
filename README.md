# Thanh Ho

I study applied math at Columbia. This is where I keep the things I work on between classes and finally get around to publishing after finals.

[My portfolio](https://thanhngnho.github.io/)

Drag the knot on the homepage to turn it, or use the arrow keys. Use the arrows below it to switch shapes.

## What’s in here

- **SwipeWise** runs a short version of my meal swipe simulation for one week.
- **QuantLab** lets you compare a moving average strategy with buying and holding five different stocks, one at a time.
- **What Can I Cook?** has four recipes to try with whatever’s in the fridge.
- **Adobe** shows how one assumption changes my class valuation. The [two-page excerpt](./Adobe-valuation.pdf) includes sections of my report and the original Excel exhibits.

## Running it

Open `index.html` in a browser for the finished version. To make changes, install Node.js 22 and run

```sh
npm ci
npm run dev
```

Vite opens `portfolio.html`. The main page is in `main.tsx`, the demos are in `Projects.tsx`, and the shapes are in `NumberArt.tsx`. I drew the small project illustrations with CSS and SVG.

Run `npm run build` after editing. It checks the TypeScript and bundles the site and report excerpts into a single `index.html`. Commit that file with the source. GitHub Pages serves the root of the main branch.

## Data and credits

I ran [QuantLab](https://github.com/thanhngnho/quantlab) on the 2018–19 [Plotly stocks sample](https://plotly.com/python/time-series/). The demo uses the precomputed results in `series.json` and starts each line at 100. The Adobe numbers are from my December 2026 accounting and finance project.

The site uses React, Lucide, Newsreader, DM Sans and IBM Plex Mono. The package and dataset licenses are included in this repository.
