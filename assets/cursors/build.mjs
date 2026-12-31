// Draws the website's mouse cursors into public/cursors. Run with: node assets/cursors/build.mjs
// PNG, because Safari doesn't show SVG cursors. Hotspots are set in components/site/site.css.
import sharp from "sharp";

const ORANGE = "#f36823";
const INK = "#07080a";

// A pointer whose tail is cut by the curve in the logo: orange on one side, ink on the other.
const blade = `
  <path d="M3 3 28 12.5C19.5 14 14 19.5 12.5 28Z" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
  <path d="M3 3 28 12.5C19.5 14 14 19.5 12.5 28Z" fill="${INK}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
  <path d="M3 3 28 12.5C21.5 13.5 17 16.5 14.800 20Z" fill="${ORANGE}"/>`;

// The site's button shape: square on the left, round on the right.
const badge = (size, icon) => {
  const a = 3, b = size - 3, r = (b - a) / 2;
  const shape = `M${a} ${a}H${b - r}A${r} ${r} 0 0 1 ${b - r} ${b}H${a}Z`;
  return `<path d="${shape}" fill="#fff" stroke="#fff" stroke-width="6"/><path d="${shape}" fill="${ORANGE}" stroke="${INK}" stroke-width="2"/>
  <g transform="translate(${size / 2 - 13.5} ${size / 2 - 12})" fill="none" stroke="${INK}" stroke-width="2.25" stroke-linecap="square">${icon}</g>`;
};

const cursors = {
  arrow: [32, blade],
  link: [44, `<g transform="translate(18 18)"><path d="M1.500 1.500H13A11 11 0 0 1 13 23.500H1.500Z" fill="#fff" stroke="#fff" stroke-width="5"/><path d="M1.500 1.500H13A11 11 0 0 1 13 23.500H1.500Z" fill="${ORANGE}" stroke="${INK}" stroke-width="2"/><path d="M8.500 13h8M13.5 9.500 17 13l-3.500 3.500" fill="none" stroke="${INK}" stroke-width="2"/></g>
    <g transform="translate(.5 .5) scale(.84)">${blade}</g>`],
  view: [64, badge(64, '<path d="M15 4h5v5M20 4l-6 6M9 20H4v-5M4 20l6-6"/>')],
  close: [64, badge(64, '<path d="M5 5l14 14M19 5 5 19"/>')],
  slide: [48, badge(48, '<path d="M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4"/>')],
};

for (const [name, [size, art]] of Object.entries(cursors)) {
  for (const scale of [1, 2]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size * scale}" height="${size * scale}" viewBox="0 0 ${size} ${size}">${art}</svg>`;
    await sharp(Buffer.from(svg)).png().toFile(`public/cursors/${name}${scale === 2 ? "@2x" : ""}.png`);
  }
}
