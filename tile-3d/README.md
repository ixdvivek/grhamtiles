# Tile 3D: product and listing page concept

Two self-contained prototype pages following the "Grham Concept" frames in
Figma. They don't use the site's shared CSS/JS yet.

- `index.html`: tile detail page ("Grham Concept – tile detail"). The tile is
  a live 3D model (three.js from jsDelivr).
- `tiles.html`: tile listing ("Grham Concept – tile list"). It has a grid of tile cards and
  All / Flooring / Railing filters.
- `concept.css`: what both pages share: header, pattern cards, the Call Us /
  WhatsApp band and the footer. Each page sets its ground colour with `--bg` on
  `<body>` (detail `#84a76f`, listing `#9b8b85`). The call band fades from that
  colour to navy.

Serve the folder over HTTP, not `file://`, because the detail page reads the tile
image's pixels to colour the edges.

## How the 3D tile is built (index.html)

- `tile.jpg` is the top design, a flat square image of the face.
- The model is two stacked boxes: a 5 mm pigment face (glossy, with edges
  coloured from the border pixels of `tile.jpg`) on a 14 mm cement-sand base.
  The model is 200 × 200 mm. Constants `PIG`, `BASE` and `S` set these values.
- The hero card stays pinned while the tile goes through five poses (`poses`):
  hero angle → thickness → layers split → back → free spin (drag). The card's
  description swaps for each stage (`steps`).

## Listing data (tiles.html)

The `tiles` array at the bottom of the page holds one entry per tile:
`{name, ml, mlText, img, href, cat}`. All 15 entries are Vanamottu for now.
Replace them as tiles are added.

## Assets

- `logo.svg` (header) and `logo-footer.svg` (white text): from Figma
- `ml-hero.svg`, `ml-small.svg`: the Malayalam name as outlines. Sama Malayalam
  isn't available as a web font.
- `i-wa-fill.svg`: WhatsApp icon
- `roomA.jpg`, `roomB.jpg`: room photos for the gallery strip
- `tile-thumb.png`: a still of the 3D tile, used on the pattern cards

## Placeholders

The phone number (+91 00000 00000) and email in the call band and footer come from
the design and are placeholders.
