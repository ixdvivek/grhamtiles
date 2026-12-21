# Tile 3D — product page concept

A self-contained prototype of a tile detail page where the tile is a live 3D
model (three.js, loaded from jsDelivr). It follows the "Grham Concept – tile
detail" frame in Figma. It doesn't use the site's shared CSS/JS yet.

Open `index.html` (served over HTTP, not `file://`, because the page reads the tile
image's pixels to colour the edges).

## How the tile is built

- `tile.jpg` is the top design, a flat square image of the face.
- The model is two stacked boxes: a 5 mm pigment face (glossy, with
  edges coloured from the border pixels of `tile.jpg`) on a 14 mm
  cement-sand base. That's 19 mm in total at 200 × 200 mm.
- Constants `PIG`, `BASE` and `S` in the script set the layer thicknesses and size.

## Scroll stages

The hero card stays pinned while the tile goes through five poses (`poses`
array): hero angle → thickness → layers split → back → free spin (drag).
The description text in the card swaps for each stage (`steps` array).

## Assets

- `logo.png`: Grham Decors logo (white), exported from Figma
- `ml-hero.svg`, `ml-small.svg`: the Malayalam name as outlines (Sama
  Malayalam isn't available as a web font)
- `i-*.svg`: grid, menu and WhatsApp icons from the Figma design

To use another tile, replace `tile.jpg` and the names in the page.
