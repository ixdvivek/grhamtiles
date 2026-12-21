# Tile 3D: product and listing page concept

Self-contained prototype pages following the "Grham Concept" frames in
Figma. They don't use the site's shared CSS/JS yet.

- `home.html`: home page ("Grham Concept – home"). The featured tiles are the first ten in `tiles.js`. Services, recent floors and the blog card use the design's text, with colour blocks where photos will go.
- `about.html`: About page ("Grham Concept – about"): story, workshop photos, team and recent floors. The team list is the `team` array at the bottom of the page.
- `tiles.html`: tile listing ("Grham Concept – tile list"). It shows every tile in
  `tiles.js`, with All / Flooring / Railing filters. Each card opens the tile's 3D page.
- `index.html#<slug>`: tile detail page ("Grham Concept – tile detail") for one tile,
  for example `index.html#verbana`. Without a slug it shows Vanamottu. The tile is a
  live 3D model (three.js from jsDelivr).
- `services.html`, `portfolio.html`, `portfolio-detail.html?project=<slug>`, `blog.html`,
  `blog-article.html?post=<slug>`, `contact.html`, `thank-you.html`, `terms.html`, `privacy.html`:
  the rest of the site in the same theme. Projects and posts come from the site's own
  `../assets/js/data.js` (Sanity, with its built-in fallback), so anything added in the Studio
  shows up here too. `content.js` has the card helpers. The contact form works as on the
  current site: it shows what the visitor is asking about (`?tile=`, `?service=`, `?project=`)
  and goes to the thank-you page without sending anything yet.
- `tiles.js`: the catalogue. There's one entry per tile:
  `{slug, name, ml, desc, bg, line, cat, rooms?}`.
- `menu.js`: the site menu ("Grham Concept – menu"), opened from the header's menu button on every page. The links, WhatsApp number and social profiles are at the top of the file.
- `motion.js` + `motion.css`: the motion layer on every page, using GSAP 3.13 with ScrollTrigger and SplitText from jsDelivr. It covers the page curtain between pages, titles rising word by word, sections, cards and photos easing in on scroll, button hovers, and the magnetic Call Us / WhatsApp buttons. It switches off under "reduce motion", and the pages work as normal if GSAP doesn't load.
- `concept.css`: what both pages share: header, pattern cards, the Call Us /
  WhatsApp band and the footer. The listing sets `--bg` on `<body>` (`#9b8b85`).
  The detail page sets it from the tile. The call band fades from `--bg` to navy.

Serve the folder over HTTP, not `file://`, because the detail page reads the tile
image's pixels.

## Adding or changing a tile

1. Put a square image of the tile's face in `tiles/<slug>.jpg` (800 × 800 works well).
2. Add an entry to `tiles.js`. `bg` and `line` can be left out: the page then
   works them out from the image when it loads (see below). You can also write them in
   by hand to fix a colour.
3. Make its card image `thumbs/<slug>.webp`. Open `index.html#<slug>` and run
   `grhamStill(480)` in the browser console. It returns a PNG of the tile at the hero
   angle. Crop it to the tile, save it at 400 × 400 as WebP, and give it a transparent
   background.

`turn` (0–3) sets how many quarter turns clockwise the first tile of the floor
preview's 2 × 2 block gets. The other three each turn one more quarter clockwise,
so the motifs meet corner to corner. The current values were picked by checking which start lines up the
edges best.

`cat` is `"flooring"` for every tile for now. The Railing tab shows "No railing tiles
yet" until some are marked `"railing"`. `rooms` lists room photos for the strip under
the floor preview. Only Vanamottu has them so far, and the strip is hidden for tiles
without any.

## How the 3D tile is built (index.html)

- The model is two stacked boxes: a 5 mm pigment face on a 14 mm cement-sand base,
  200 × 200 mm. The face is glossy, and its edges are coloured from the image's border pixels.
  Constants `PIG`, `BASE` and `S` set these values.
- The hero card stays pinned while the tile goes through five poses (`poses`):
  hero angle → thickness → layers split → back → free spin (drag). The card's
  description swaps for each stage (`steps`). The first one is the tile's own `desc`.

## Page background rule

Each tile's page background comes from its image (`tileGround` in index.html; the
`bg` values in tiles.js were made with the same rule):

1. Find the tile's main colour: the most common hue among its coloured pixels.
   Near-greys, near-blacks and near-whites are ignored.
2. Keep that hue and give it a soft, pastel chroma (OKLCH C ≤ 0.085). The chroma is
   never more than 60% of the tile's own, so the background stays quieter than the tile.
3. Make it as light as possible while white text keeps at least **3:1** contrast.
4. If that ends up close to the tile's main colour in lightness, the chroma drops further,
   to a nearly neutral tint, so the tile doesn't blend into the background.
5. Black, white and grey tiles (Origami, French Classic, Chess) have no main hue. They
   get a soft warm grey, `#9a948d`.

## Assets

- `tiles/`: tile face images. `thumbs/`: 3D stills for the cards.
- `logo.svg` (header) and `logo-footer.svg` (white text): from Figma
- `i-wa-fill.svg`: WhatsApp icon
- `roomA.jpg`, `roomB.jpg`: Vanamottu room photos
- Malayalam names are set in Arima (Google Fonts).

## Placeholders

Phone and WhatsApp use +91 80899 19555 and email hello@grhamtiles.com, as on the current site.
The photos for services, projects and the contact map are still colour blocks.

## Sanity on GitHub Pages

data.js loads the live Sanity content in the browser, so the site's own address has to be on
the Sanity project's CORS list (sanity.io/manage → API → CORS origins). Until
`https://ixdvivek.github.io` is added, these pages show data.js's built-in fallback projects and posts.
