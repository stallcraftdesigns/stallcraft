# 001: Public site redesign

**Context.** The old public site used stock photos and generic animation, so it did not show what StallCraft makes.

**Decision.** Plain CSS and hand-drawn code graphics built on one motif, the crescent in the logo. Each page has its own drawing.
Visitors can type their brand and pick a colour, and every stall drawing and the quote form use it (`components/site/brand.js`).

- GSAP and Lenis for scroll motion, Three.js only for the scroll-built stall, and it loads when that section is near.
- The hall scene is a 2D canvas (`crowdScene.js`). It stops when it is off screen.
- Page headers were first drawn as isometric SVG. They are now rendered 3D scenes, see [002](002-rendered-3d-scenes.md).

**Options considered.** Stock illustration and video: not unique and heavier. MUI on public pages: larger download and a generic look.

**Trade-offs.** The drawings are code, so changing one needs a developer. All motion has a still version for "reduce motion".

**Tokens.** Orange `#f36823`, ink `#07080a`, hall `#dfe2e3`, carpet `#3c4043`, orange text on white `#b8430a`. Type is Archivo with its width axis.
