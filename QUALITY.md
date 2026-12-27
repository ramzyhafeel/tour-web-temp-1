# Ceylon Holidays quality report

## Coverage

The project retains 42 original URLs and adds eight public pages. The static 404 page is excluded from indexing and the sitemap.

| Page | Count |
| --- | ---: |
| Home | 1 |
| Interactive map | 1 |
| Tours and individual itineraries | 17 |
| Destinations and individual guides | 17 |
| Services, transportation and hotels | 3 |
| Gallery, reviews and About | 3 |
| Contact and trip planner | 2 |
| Travel journal and articles | 4 |
| Privacy policy and terms | 2 |

## Interactive map and search

The local production preview of `/map` scored 99 for mobile performance and 100 on desktop in Lighthouse 13.6.0. Accessibility, best practices and SEO scored 100 on both profiles. Mobile LCP was 2.04 seconds, desktop LCP was 0.67 seconds and CLS was zero on both. These lab measurements cover initial page load. Map imagery depends on external services.

Chrome loaded all three map layers and verified the homepage selection after navigation and refresh. Tests covered the 12 markers, guide and enquiry links, keyboard selection, filters, fit and reset controls and a mobile tap. The four search categories fit all seven tested widths. The search checks also covered suggestions, keyboard selection, empty results, planner, map and contact shortcuts.

## Motion update

The homepage and Udawalawe guide were retested in a local Chrome production preview with Lighthouse 13.6.0. Both profiles scored 100 in accessibility, best practices and SEO. Times below are in milliseconds.

| Path | Mobile performance | Desktop performance | Mobile LCP | Desktop LCP | Max CLS | Mobile TBT | Desktop TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 94 | 99 | 1962 | 790 | 0.0000 | 259 | 13 |
| /destinations/udawalawe | 99 | 100 | 1960 | 631 | 0.0000 | 0 | 0 |
| /packages | 99 | 100 | 2188 | 797 | 0.0000 | 53 | 0 |

The mobile homepage initially scored 92 with a 3009 ms LCP. Reusing the mobile hero image in the welcome and sizing the next two images for phones reduced the extra downloads. The welcome runs for 5.8 seconds unless skipped or accelerated. Lighthouse LCP measures painting, so it does not indicate when the welcome is over.

Adding the island guide and two moving photo strips brought mobile performance from 96 to 89 in the first test. Reserving the print dimensions, rendering the rows as visitors approach and skipping offscreen layout during the welcome brought it to 95. The tour listing row is from the preceding animation update.

The homepage row includes the illustrated destination map with the new Udawalawe stop and site search. Mobile performance was one point below the target. Delaying pin and thumbnail rendering also scored 94 and increased measured blocking time, so the controls stay in the static page. The map artwork and photographs use native lazy loading.

The map checks exercise all 12 stops at 320, 375, 390, 768, 820, 1024, 1440 and 1920 pixels. The checks covered marker labels, the photo panel, selection, thumbnails, autoplay, hover pause, swipes, reduced motion and navigation to a destination guide.

The mobile tour listing measured 2934 ms LCP before tuning the masthead and extending the homepage's paint-first hydration to other static routes. One retest with a second Chrome task running scored 93, with 288 ms of blocking time. The table uses the isolated retest.

The Chrome motion checks cover first arrival, skip, accelerated landing, Escape, session replay, autoplay, pausing and resuming, manual controls, scrolling out of view, animated totals, photo changes, reduced motion and scene controls at all seven widths. CSS scroll timelines are progressive enhancements.

## Lighthouse baseline before the motion update

Lighthouse 13.6.0 with Chrome 159 headless on Windows, using local Vite production previews, simulated mobile throttling and the desktop preset. Each row shows the latest measurement for the tested URL on each device profile during optimisation. The checks cover 17 representative pages, with one example per detail template.

**Accessibility, best practices and SEO each scored 100 in all 34 audits below.** LCP and total blocking time (TBT) are in milliseconds. CLS is the greater of the two layout shift values, rounded to four decimals.

| Path | Mobile performance | Desktop performance | Mobile LCP | Desktop LCP | Max CLS | Mobile TBT | Desktop TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| / | 99 | 100 | 1685 | 220 | 0.0000 | 85 | 0 |
| /packages | 99 | 100 | 2112 | 674 | 0.0000 | 48 | 0 |
| /destinations | 99 | 100 | 1964 | 496 | 0.0000 | 12 | 0 |
| /about | 99 | 100 | 2195 | 531 | 0.0000 | 4 | 0 |
| /contact | 99 | 100 | 2121 | 570 | 0.0000 | 30 | 0 |
| /customize-tour | 99 | 100 | 2163 | 591 | 0.0000 | 54 | 0 |
| /gallery | 99 | 100 | 2191 | 717 | 0.0000 | 21 | 0 |
| /packages/7-day-sri-lanka | 98 | 100 | 2350 | 632 | 0.0000 | 0 | 0 |
| /destinations/ella | 99 | 100 | 2037 | 573 | 0.0000 | 28 | 0 |
| /services | 98 | 100 | 2436 | 650 | 0.0000 | 0 | 0 |
| /transportation | 98 | 100 | 2349 | 511 | 0.0000 | 2 | 0 |
| /hotels | 100 | 100 | 1885 | 472 | 0.0000 | 4 | 0 |
| /reviews | 99 | 100 | 2177 | 550 | 0.0000 | 8 | 0 |
| /blog | 98 | 99 | 2347 | 937 | 0.0000 | 81 | 0 |
| /blog/one-week-in-sri-lanka | 99 | 100 | 2270 | 650 | 0.0000 | 2 | 0 |
| /privacy-policy | 99 | 100 | 2121 | 610 | 0.0000 | 82 | 0 |
| /terms-and-conditions | 99 | 100 | 2183 | 610 | 0.0000 | 58 | 0 |

The initial mobile homepage measurement was 93 with a 3,174 ms LCP. The final homepage uses a separate small-screen crop, AVIF thumbnails, local font subsets and an early static paint before React hydration. Cards and gallery images load lazily. The initial mobile package list measurement was 86 with a 4,218 ms LCP.

These are local lab observations. Public hosting, devices, network and real content can change the results. INP requires interaction data from actual users and has not been established. TBT measures main-thread blocking during load. Automated checks cannot certify WCAG conformance.

## Functional verification

- ESLint, production build and static verification passed. The project has no standalone TypeScript step.
- Chrome checked 50 public pages and the missing-page response at 320, 375, 390, 768, 1024, 1440 and 1920 pixels. All 357 layout checks passed. Desktop and mobile screenshots received separate visual review.
- All 96 illustrated map stop and width combinations passed. The initial park slide and Full GPS map link were checked, along with site search using the floating navigation, keyboard shortcut and mobile drawer.
- Verified carousel controls, mobile navigation, the services menu, gallery filters and keyboard controls, tour duration and search, day details, hotel and destination presets, feedback, quick enquiry, validation and the five planner flows. Confirmed message contents and draft download data without sending customer information.
- Verified WhatsApp URL encoding and the disabled state using temporary in-memory test settings. No live message or email was sent. Actual delivery still requires the owner’s channels.
- The static verifier checks one H1 per public page, unique titles and descriptions, JSON-LD, internal links, canonical paths, image variants, sharing images, sitemap, robots and 404 indexing. No live search indexing or field data was available.
