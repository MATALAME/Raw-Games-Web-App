# Raw Games

A game discovery catalog with featured picks, genre and platform filters, search, and game details. No account or purchasing flow is required.

Run locally with `npm start`, test with `npm test -- --watchAll=false`, and create a production build with `npm run build`.

The catalog supplements its featured picks with data from the [FreeToGame API](https://www.freetogame.com/api-doc). If the API is unavailable or blocked by the browser, the featured picks remain available and the catalog displays a notice.

## Offline edition

Run `npm run build:offline` to create `dist/RawGames-offline.html`. Open or share that single HTML file; no web server or internet connection is needed. Images are resized and compressed as WebP for the offline file; the source artwork is unchanged. It includes the four featured games and existing project artwork, not the live API catalog. Search, filters, and game details work offline. The included fonts are licensed under the SIL Open Font License; their notices are embedded in the HTML and available in `src/fonts/`.

The game's artwork is included from the existing project. Check that you have permission to redistribute it before sharing the offline file.
