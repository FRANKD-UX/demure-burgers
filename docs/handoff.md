# Review handoff

## Content

The [Mr D Northmead listing](https://www.mrd.com/delivery/restaurant/demure-burgers-northmead/36413) was checked on 16 December 2026. The local snapshot contains all 31 distinct listed products in seven categories. It retains the published spelling of names, listing descriptions and “From” prices. The site labels those prices as indicative and sends visitors to Mr D for current availability. Three items were marked sold out at the time of verification; the site does not present a live inventory status.

## Verification

| Check | Result |
| --- | --- |
| Production build and preview | `npm run build` passed; the preview returned HTTP 200 from `dist/`. |
| Static tests | `npm test`: 5 passed. |
| Chromium, production build in a project subdirectory | 320, 375, 768, 1024, 1440 and 1920 px passed. Checked headline fit, horizontal overflow, images, the seven filters, category shortcuts, ordering and social destinations, and console errors. Checked mobile navigation and Escape focus restoration at 320 and 375 px. |
| Motion | Local GSAP initialized, parallax responded to scroll, switching to reduced motion reverted it, and the category menu remained usable. |
| Automated accessibility scan | Axe reported no WCAG A/AA violations at 1440 or 375 px, including the open mobile menu. Text over textured and photographic surfaces was flagged for manual contrast review. |

Screenshots: [desktop hero](review/desktop-hero.png) · [desktop homepage](review/desktop-homepage.png) · [mobile hero](review/mobile-hero.png) · [mobile homepage](review/mobile-homepage.png).

## Open decisions

- **Visual sign-off:** The only reference image found in the project was the older amber-and-condensed-type [`north-star-approved.png`](north-star-approved.png). The implementation follows the written Quiet Luxury brief. The separate Quiet Luxury North Star, approved hero and Feast Fest visuals are needed to verify visual fidelity against those images.
- **Source mapping:** Frank confirmed public usage rights for the logo and the photographs used. The archive-based numbering can still be checked against the original numbered contact sheet. See the [provenance register](asset-provenance.md).
- **Product matches:** Confirm the exact burger in 04 and any specific products in the collection or sharing photography before attaching menu names. “The Signature” is campaign copy, and sharing imagery is editorial.
- **Ordering details:** Direct prices and operating hours are unconfirmed. No hours are published. Ordering and social URLs are those supplied in the brief; no real order or WhatsApp message was sent.
- **Publication:** The [public GitHub repository](https://github.com/FRANKD-UX/demure-burgers) uses GitHub Actions to publish the production build to [GitHub Pages](https://frankd-ux.github.io/demure-burgers/).
