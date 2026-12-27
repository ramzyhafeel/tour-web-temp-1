# Ceylon Holidays

English-language private travel website for Sri Lanka, owned by Karunakaran. React 19, React Router, Vite 7, Tailwind CSS 4 and npm. The static build renders 50 public URLs and a noindex 404 before the React client loads. No application server or database is required.

## Development

Use Node 24 and npm. Run `npm ci`, then choose one of the following.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Rendered pages with automatic reload at http://localhost:5174 |
| `npm run dev:hmr` | Source modules with React Fast Refresh on the same port |
| `npm run build` | Create the deployable site in `dist/` |
| `npm run preview` | Preview an existing build at http://localhost:5173 |
| `npm start` | Build, then preview |
| `npm run lint` | Check JavaScript and JSX |
| `npm run check:build` | Verify routes, links, images, metadata, schema, sitemap, robots and 404 |

The React compiler integration uses `@vitejs/plugin-react` because Windows Application Control blocked the native SWC binary on this workstation. The framework and deployment model are unchanged. The project uses JavaScript and has no TypeScript check.

## Public configuration

Copy `.env.example` to `.env.local` for local use. Configure values in Vercel before a production build. Vite embeds these values in the site, so use only approved public information. Never put a secret in a `VITE_` variable.

| Setting | Value |
| --- | --- |
| `VITE_SITE_URL` | The primary HTTPS origin, without a path or query. The reserved `.example` fallback is for development. A Vercel production build rejects it. |
| `VITE_VERIFIED_WHATSAPP` | Business number verified by the owner, with country code and digits only. Formatting is checked locally. The site cannot check account ownership. |
| `VITE_EMAIL` | Public destination for email enquiries |
| `VITE_PHONE` | International phone number beginning with + |
| `VITE_ADDRESS` | Public office address, if applicable |
| `VITE_INSTAGRAM`, `VITE_FACEBOOK` | Approved HTTPS profile links |
| `VITE_GOOGLE_REVIEWS`, `VITE_WRITE_REVIEW`, `VITE_TRIPADVISOR` | Approved public review links |

The contact page, quick planner, feedback and detailed planner create a draft locally. Visitors can copy or download it. Configured messaging links hand the draft to the visitor’s WhatsApp or mail application for review and sending. No form endpoint, lead storage, analytics, automatic delivery or payment processing is included. Without a contact channel the site explains that it can only save a draft. Long enquiries can exceed the message URL limits of some mail or chat applications. Copy and download stay available.

## Launch on Vercel

1. Confirm the primary domain and at least one enquiry channel. Set the environment variables in the target project. Configure the primary domain and any redirects in Vercel.
2. Review the suggested itineraries and service descriptions, owner introduction, terms and privacy text. Confirm commercial rights to the supplied travel photography and permission to publish the owner group photo. The source folder included a partial Pexels record, retained in `public/images/sources.json`. The other supplied photographs had no accompanying licence records.
3. Run `npm ci`, `npm run lint`, `npm run build`, then `npm run check:build`. Use the Vercel build command `npm run build && npm run check:build` and output folder `dist`. Keep `vercel.json` for clean URLs, security headers and cache settings. Do not add a catch-all rewrite to the home page.
4. Check the deployed sitemap, robots file, canonical URLs, social cards, direct detail links and 404 status. Test contact links with the owner before opening enquiries. Rebuild after changing public settings.

## Content and routing

- `src/data/site.js` holds brand, contact and navigation settings. `src/data/seo.js` builds metadata and JSON-LD from the same data as the visible pages.
- `src/data/packages.js` defines suggested day plans. Package and destination slugs are permanent URLs. Rates are on request. No customer ratings are claimed.
- `src/data/destinations.js` provides 16 destination guides. `src/data/blog.js` contains the three journal articles. The route list in `src/entry-server.jsx` drives static rendering and sitemap generation.
- `src/components/ui/Photo.jsx` selects responsive local AVIF and WebP images. Provide matching sizes and a 1200 × 630 sharing JPEG for new hero images. Keep the alternative text in `src/data/gallery.js` current.
- The five planner modes accept `service`, `package`, `destination`, `starTier` and `vehicle` query parameters. Check the service IDs in `src/data/services.js`.

## Search and navigation

The search dialog offers places, tours and experiences, with journal articles and other pages available under Everything. Edit the suggestions and activities in `src/data/search.js`. The arrow keys choose a result, Enter opens it and Escape closes search. Explore the map opens `/map`. The homepage Full GPS map link also carries the selected stop to this page. See [map providers and usage notes](MAP.md).

Use Ctrl+K or Command+K to search destinations, tours, articles and pages. Search is also available in the floating desktop header and the mobile menu. The green enquiry button links to the contact page until an approved WhatsApp number is configured. Restart the production preview after adding new URLs so its route list refreshes.

## Animation and accessibility

The homepage plays a 5.8 second welcome once per tab session. Skip it with Escape or Skip intro, hold the plane to accelerate, or use Replay welcome in the homepage footer. Direct links to sections bypass it. The carousel advances after 6.8 seconds and waits for the next photo to load. Manual selection pauses playback. With reduced motion enabled, the site skips the welcome, disables autoplay and retains manual navigation.

Adjust the welcome in `src/styles/arrival.css` and its fallback timer in `src/lib/arrival.js`. Carousel, menu, dialog and page animations live in `src/styles/motion.css`. The shared scroll observer in `src/components/Motion.jsx` also handles filtered lists and route changes.

The interactive map at `/#destination-map` follows the hero. Its 12 stops change every eight seconds while visible. Hovering pauses the clock. Picking a pin, thumbnail or arrow, or swiping a photograph pauses autoplay until Play is pressed. The markers in `src/data/mapStops.js` are percentages of the illustrated map. Distances are rounded straight-line estimates from central Colombo. The visit times are suggestions. See [map artwork and data notes](MAP.md).

The homepage guide at `/#explore-island` cycles through five destinations every six seconds. Visitors can select a theme, swipe the stack or follow the photo link. The two rows at `/#island-moments` have opposite directions and share the gallery photo viewer. Pause and keyboard controls work independently of the hero. Edit the two lists in `src/components/home/IslandExplorer.jsx` and `src/components/home/TravelMoments.jsx`, with styling in `src/styles/island.css`.

## Quality checks

See [the audit report](QUALITY.md) for measured results. With a fresh production preview running, the optional Chrome smoke test uses Puppeteer Core installed separately from production dependencies.

```sh
npm install --prefix .cache --no-save puppeteer-core@25.11.0
node scripts/check-browser.mjs
node scripts/check-motion.mjs
node scripts/check-map.mjs
node scripts/check-atlas.mjs
```

Set `CHROME_PATH` if Chrome is outside its standard Windows location. The test checks all widths, missing-page responses, filters, mobile navigation, gallery keyboard support, tour presets and all planner paths without sending messages.

Run Lighthouse on one URL at a time with Chrome available. Replace the path for each page to audit.

```sh
npx --yes lighthouse@13.6.0 http://localhost:5173/ --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=.cache/home-mobile.json
npx --yes lighthouse@13.6.0 http://localhost:5173/ --preset=desktop --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=.cache/home-desktop.json
```
