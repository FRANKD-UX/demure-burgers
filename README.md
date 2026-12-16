# Demure Burgers — The Art of Indulgence

**Quiet Luxury | Food advertising meets web design | 100 Websites Challenge**

[View the live website](https://frankd-ux.github.io/demure-burgers/)

An independent portfolio project for a virtual kitchen in Northmead, Benoni, South Africa. The objective was to translate an established social media presence into a distinctive, mobile-friendly food discovery and ordering experience.

## Business discovery and strategy

Research across TikTok, Facebook, Instagram and Mr D informed the content and ordering journey. Because Demure operates a virtual kitchen with no walk-ins, the website prioritises food discovery and direct links to existing ordering channels rather than reservations or a new checkout system.

**Social media → Website → Food discovery → Order**

The menu is a dated snapshot of 31 distinct products across seven categories from Mr D, checked on 16 December 2026. Prices are indicative, not live quotes; availability and direct-order pricing remain with the business.

## Creative direction

The initial Art of Indulgence concept used charcoal, amber and cream. Although these colours complemented the food, the combination risked resembling a conventional gourmet burger website. The final Quiet Luxury direction instead draws on the contrast between the understated name Demure and its indulgent food.

> Restrained design, unrestrained food.

| Colour | Hex | Rationale |
| --- | --- | --- |
| Dark Olive | `#30382A` | Understated sophistication and a distinctive alternative to conventional fast-food colours. |
| Espresso | `#241C17` | Rich depth and associations with grilled food and toasted ingredients. |
| Antique Gold | `#B6A16B` | Restrained premium accents rather than conventional fast-food yellow. |
| Parchment | `#F1E9DA` | Warm editorial contrast and readable menu surfaces. |

The palette is implemented in CSS custom properties. Bodoni Moda provides expressive, high-contrast editorial headlines; system sans-serif typography supports functional navigation, prices and body copy. Subtle grain adds depth without competing with the food.

## Advertising-first hero

Rather than placing copy and a product photograph into two disconnected columns, the hero is composed as a single food advertisement. Oversized typography sits behind an isolated authentic burger, with a contact shadow and carefully placed supporting copy and calls to action. Independent HTML and image layers keep the design responsive and interactive rather than flattening the reference artwork into a screenshot.

The campaign label “The Signature” deliberately avoids assigning an unconfirmed menu name to the photographed burger.

## Experience and final refinements

- **The Demure Collection:** expanded from a small selection into an editorial gallery of ten distinct photographs, with full-resolution lightbox viewing and uncropped gallery images.
- **More than a burger / sharing:** photographic compositions communicate the breadth of the offering without claiming unverified meal identities.
- **Menu:** seven category filters and indicative prices help visitors explore the offering.
- **Small details. Big appetites.:** branded packaging and food presentation support the story, with prominent Instagram, Facebook and TikTok marks.
- **Make it Demure:** branded WhatsApp and Mr D ordering tiles make the next step recognizable.
- **Footer:** recognizable social icons replace text-only links; portfolio attribution belongs in this README rather than the customer-facing interface.

## Engineering approach

The site uses plain HTML, CSS and JavaScript, locally bundled Bodoni Moda fonts and GSAP 3.15.1. CSS handles responsive composition and local WebP photography; GSAP provides restrained motion with reduced-motion support. A Node build produces static output for GitHub Pages. Relative asset URLs support project-subdirectory hosting. There is no backend, custom checkout or live inventory integration.

## Quality assurance

The recorded implementation handoff reports five passing static tests, a successful production build and Chromium checks at 320, 375, 768, 1024, 1440 and 1920 pixels. Checks covered overflow, headline fit, images, filters, navigation, destinations and console errors. Axe reported no WCAG A/AA violations in the tested desktop and mobile states, with manual contrast review still recommended for textured and photographic surfaces. These are recorded results, not a fresh test run performed for this documentation update.

See [verification and open decisions](docs/handoff.md) for details.

## Photography decisions

Generated concept artwork was used to explore composition, not to represent actual products. Production imagery comes from the supplied photo archive. Images with unresolved AI-content uncertainty were withheld; uncertain product identities are treated as editorial imagery. The hero cutout preserves the photographed ingredients and proportions. The project records Frank's confirmation of public usage rights for the logo and photographs used.

Sources: [Facebook](https://web.facebook.com/profile.php?id=61572398680024), [Instagram](https://www.instagram.com/demureburgers/), [TikTok](https://www.tiktok.com/@demureburgersptyltd), and [Mr D](https://www.mrd.com/delivery/restaurant/demure-burgers-northmead/36413). See the [asset provenance register](docs/asset-provenance.md) for file-level mapping.

## Reflection

This project demonstrates how business discovery, art direction and engineering can support the same objective. The key decisions were to differentiate the brand through colour, use authentic photography as the visual centrepiece, and make existing ordering channels easy to reach. Iterative review expanded the gallery and improved social and ordering visibility without discarding the approved design direction.

This is an independent 100 Websites Challenge portfolio project, not a claim of an official commercial commission.


## Local preview

```sh
npm run build
npm run dev
```

Open [http://localhost:4173](http://localhost:4173). The preview serves the production output from `dist/`. All page assets use relative URLs for GitHub Pages project hosting. No install is required for the build or static tests.

```sh
npm test
npm run build
node tests/browser-test.cjs
```

The browser test requires Playwright and Chromium. Set `PLAYWRIGHT_PACKAGE` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` to reuse existing installations if needed. The test serves `dist/` under `/demure-burgers/` and writes the review screenshots to `docs/review/`.

## Photography and brand assets

The gallery uses ten distinct, uncropped photographs from the supplied `burger.zip`. Each thumbnail opens the same photograph at its original pixel dimensions, encoded locally as WebP. The official Demure logo is used in the brand placements. Archive images 11–15 remain outside the build pending confirmation, and the gallery omits image 05, a second view of the sharing spread. See the [asset provenance register](docs/asset-provenance.md) for the archive-to-file mapping.

Instagram, Facebook, TikTok and WhatsApp marks are optimized local WebP renditions of [Bootstrap Icons](https://icons.getbootstrap.com/). The Mr D tile uses the official icon from [Mr D’s App Store listing](https://apps.apple.com/za/app/mr-d-groceries-takeaway/id1031141698).

## Review materials

Desktop and mobile hero, homepage and lightbox screenshots are retained locally in `docs/review/`; the original photo archive also remains local. See [asset provenance](docs/asset-provenance.md) and [verification and open decisions](docs/handoff.md).

Review screenshots and the original photo archive stay in the local project. The GitHub Pages workflow builds and publishes only `dist/`. Frank confirmed public usage rights for the logo and the photographs used on the site.
