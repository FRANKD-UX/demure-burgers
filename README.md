# Demure Burgers — The Art of Indulgence

An independent 100 Websites Challenge concept for a virtual kitchen in Northmead, Benoni. The site is plain HTML, CSS and JavaScript. Photography, fonts and GSAP are served locally; orders go to WhatsApp or Mr D.

[GitHub Pages site](https://frankd-ux.github.io/demure-burgers/)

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

## Local review

- Desktop (1440 px): [hero](docs/review/desktop-hero.png) · [full homepage](docs/review/desktop-homepage.png) · [lightbox](docs/review/desktop-lightbox.png)
- Mobile (375 px): [hero](docs/review/mobile-hero.png) · [full homepage](docs/review/mobile-homepage.png) · [lightbox](docs/review/mobile-lightbox.png)
- [Asset provenance](docs/asset-provenance.md) · [Verification and open decisions](docs/handoff.md)

Review screenshots and the original photo archive stay in the local project. The GitHub Pages workflow builds and publishes only `dist/`. Frank confirmed public usage rights for the logo and the photographs used on the site.
