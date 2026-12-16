# Asset provenance

The original JPEGs are preserved unmodified in the local file `docs/sources/burger.zip`, copied from `~/Downloads/burger.zip`. SHA-256: `8679fb3581c798d4fd9e8977111e6d08d6e7614a8d215525667f0c7f9cda7375`. The ZIP contains 18 entries and 17 unique photos. Photo numbers below follow archive order after removing the byte-identical pair for `840591306…`. The original numbered contact sheet wasn't available as a separate file; this mapping matches the brief's logo, burger and packaging cues. The long numeric filenames were preserved in the source archive. Post-level source URLs are not recorded in the archive. Frank confirmed public use of the logo and the photographs used on the site.

| Image | Original JPEG | Local WebP in `assets/photography/` | Placement and processing |
| --- | --- | --- | --- |
| 01 | `474891949_122101519274746622_895854263225304562_n.jpg` | `01-brand-mark.webp` | Supplied logo; isolated, trimmed and resized. Header, favicon and footer. |
| 02 | `613017610_17987735345923047_4783729535555187762_n.jpg` | `collection/02-toasted-sandwich.webp` | Toasted sandwich in the gallery. |
| 03 | `620853191_17989190252923047_4388964932797314628_n.jpg` | `03-feast.webp` | Cropped sharing spread. Editorial use; no product identification. |
| 04 | `620729512_17989190243923047_7189930923836229220_n.jpg` | `04-signature.webp`, `04-signature-small.webp` | Hand-traced alpha mask, background and glove removed; burger colour, proportions and ingredients retained. “The Signature” is campaign copy. |
| 05 | `619968206_17989190261923047_6037569753877006133_n.jpg` | `05-table.webp` | Cropped wide view of the spread; sharing inset. |
| 06 | `631534980_17991464942923047_2353746688511438322_n.jpg` | `06-sides.webp` | Cropped sides photo; left side of “More than a burger.” |
| 07 | `641448095_17992915793923047_8781422596768739772_n.jpg` | `07-combo.webp` | Cropped takeaway spread; right side of “More than a burger.” |
| 08 | `748510316_122187763328746622_7552130054041204607_n.jpg` | `08-packaging.webp` | Branded kraft packaging in the kitchen story. |
| 09 | `813546236_122195317514746622_1528578721858729452_n.jpg` | `09-collection.webp` | Cropped burger portrait; editorial collection. |
| 10 | `814999096_18021167693923047_5739746659303597326_n.jpg` | `10-collection.webp` | Cropped branded buns; editorial collection. |
| 16 | `846754535_18024842339923047_4274253768611587186_n.jpg` | `16-presentation.webp` | Kitchen story; food presentation and brand sign. |
| 17 | `864228933_18026495939923047_760636753005428559_n.jpg` | `17-collection.webp` | Cropped burger portrait; editorial collection. |

The photographs above were resized and encoded as WebP. The supporting photos have mild colour balancing; some receive a CSS mask or exposure adjustment in the layout. The gallery uses separate uncropped encodes of archive images 02, 03, 04, 06–10, 16 and 17 in `assets/photography/collection/`. Matching `-full.webp` files retain the original pixel dimensions. Photo 05 remains in the sharing inset. Images 11–15 remain in the source archive and are excluded from the site and its build pending confirmation. The earlier concept artwork is retained with the existing project files; none of it ships in `dist/`.

- `grain.webp`: small procedural noise tile used as surface texture; contains no food imagery.
- `assets/fonts/bodoni-moda*.woff2`: Bodoni Moda Latin files from Google Fonts, bundled with the [SIL Open Font License](../assets/fonts/Bodoni-OFL.txt).
- `assets/vendor/gsap.min.js`: GSAP 3.15.1 from npm, bundled locally under [GreenSock’s standard license](https://gsap.com/standard-license).
- Category symbols: hand-drawn line icons in `index.html`.
