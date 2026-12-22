// Draws the homepage hero landscape: five SVG layers in public/scene/, stacked
// and moved at different speeds on scroll (StoryHero). Godavari-delta farmland
// around Eluru: sky with a low sun, a hazy far tree line with coconut palms,
// paddy fields, a drip-irrigated field, and grass in front.
//
// Run:  node scripts/makescene.mjs
// The output files are committed; rerun only to change the drawing.
// Every layer uses the same 1600×900 canvas, so they line up when stacked.

import { mkdirSync, writeFileSync } from "node:fs";

const W = 1600;
const H = 900;
const OUT = new URL("../public/scene/", import.meta.url);

/** Small seeded random, so the drawing is identical on every run. */
function rng(seed) {
  let s = seed % 2147483647;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const r1 = (n) => Math.round(n * 10) / 10;

/** Smooth curve through points (Catmull-Rom → cubic Bézier). */
function smooth(pts) {
  let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${r1(c1[0])},${r1(c1[1])} ${r1(c2[0])},${r1(c2[1])} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return d;
}

/** Height of a rolling ridge at x: a base line plus a few sine waves. */
function ridgeY(x, base, waves) {
  return waves.reduce((y, [amp, freq, phase]) => y + amp * Math.sin(x * freq + phase), base);
}

function ridgePoints(base, waves, step = 50) {
  const pts = [];
  for (let x = -60; x <= W + 60; x += step) pts.push([x, ridgeY(x, base, waves)]);
  return pts;
}

/** A filled band from the ridge down to the bottom of the canvas. */
function band(base, waves, fill, extra = "") {
  const top = smooth(ridgePoints(base, waves));
  return `<path d="${top} L${W + 60},${H} L-60,${H} Z" fill="${fill}"${extra}/>`;
}

/** A line that follows a ridge shape (field bunds, drip lines). */
function contour(base, waves, stroke, width, extra = "") {
  return `<path d="${smooth(ridgePoints(base, waves))}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${extra}/>`;
}

/** Coconut palm: a curved trunk and leaf-shaped fronds that droop under their weight. */
function palm(x, y, h, color, lean, seed = 1) {
  const rand = rng(seed * 97 + Math.round(x));
  const tx = x + lean;
  const ty = y - h;
  const tw = Math.max(1.6, h * 0.05);
  // trunk: a little thicker at the base, gently curved
  let s = `<path d="M${r1(x - tw * 0.7)},${r1(y)} Q${r1(x + lean * 0.15 - tw * 0.4)},${r1(y - h * 0.55)} ${r1(tx - tw * 0.35)},${r1(ty)} L${r1(tx + tw * 0.35)},${r1(ty)} Q${r1(x + lean * 0.15 + tw * 0.4)},${r1(y - h * 0.55)} ${r1(x + tw * 0.7)},${r1(y)} Z" fill="${color}"/>`;
  // fronds: angle in degrees (0 = right, -90 = straight up)
  for (const deg of [-172, -148, -122, -97, -72, -46, -20, 6]) {
    const a = ((deg + (rand() - 0.5) * 12) * Math.PI) / 180;
    const L = h * (0.4 + rand() * 0.14);
    const ex = tx + L * Math.cos(a);
    const ey = ty + L * Math.sin(a) + L * 0.6; // droop
    const cx = tx + L * 0.6 * Math.cos(a);
    const cy = ty + L * 0.6 * Math.sin(a) - L * 0.12;
    const dx = ex - tx;
    const dy = ey - ty;
    const len = Math.hypot(dx, dy) || 1;
    const w = h * 0.055;
    const nx = (-dy / len) * w;
    const ny = (dx / len) * w;
    s += `<path d="M${r1(tx)},${r1(ty)} Q${r1(cx + nx)},${r1(cy + ny)} ${r1(ex)},${r1(ey)} Q${r1(cx - nx)},${r1(cy - ny)} ${r1(tx)},${r1(ty)} Z" fill="${color}"/>`;
  }
  return s;
}

/** Young crop plant: two leaves on a short stem. */
function sprout(x, y, size, color) {
  const l = size;
  return (
    `<path d="M${r1(x)},${r1(y)} q${r1(-l * 0.9)},${r1(-l * 0.25)} ${r1(-l * 1.05)},${r1(-l * 1.05)} q${r1(l * 0.75)},${r1(l * 0.15)} ${r1(l * 1.05)},${r1(l * 1.05)}Z" fill="${color}"/>` +
    `<path d="M${r1(x)},${r1(y)} q${r1(l * 0.9)},${r1(-l * 0.25)} ${r1(l * 1.05)},${r1(-l * 1.05)} q${r1(-l * 0.75)},${r1(l * 0.15)} ${r1(-l * 1.05)},${r1(l * 1.05)}Z" fill="${color}"/>`
  );
}

function cloud(x, y, s) {
  return `<g fill="#FFFFFF" opacity="0.78">
    <ellipse cx="${x}" cy="${y}" rx="${70 * s}" ry="${22 * s}"/>
    <ellipse cx="${x - 38 * s}" cy="${y - 10 * s}" rx="${34 * s}" ry="${22 * s}"/>
    <ellipse cx="${x + 20 * s}" cy="${y - 20 * s}" rx="${40 * s}" ry="${28 * s}"/>
  </g>`;
}

function svg(body, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">${defs ? `<defs>${defs}</defs>` : ""}${body}</svg>\n`;
}

/* ── Layers ──────────────────────────────────────────────────────────────
   The sun and several palms sit between x≈600 and x≈1000: a portrait phone
   shows only that middle slice of the 1600-wide canvas. */

const SUN_X = 860;

const sky = svg(
  `<rect width="${W}" height="${H}" fill="url(#sky)"/>
   <circle cx="${SUN_X}" cy="520" r="300" fill="url(#glow)"/>
   <circle cx="${SUN_X}" cy="520" r="58" fill="#FFE2B0"/>
   ${cloud(260, 190, 1.2)}${cloud(1240, 140, 1)}${cloud(720, 260, 0.75)}${cloud(1480, 300, 0.7)}`,
  `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#9FD3F0"/><stop offset="0.5" stop-color="#CBE8F6"/>
     <stop offset="0.7" stop-color="#F6EAD6"/><stop offset="1" stop-color="#FCE2C0"/>
   </linearGradient>
   <radialGradient id="glow"><stop offset="0" stop-color="#FFE6BA" stop-opacity="0.9"/><stop offset="1" stop-color="#FFE6BA" stop-opacity="0"/></radialGradient>`
);

const FAR = [545, [[14, 0.004, 1], [7, 0.011, 2]]];
let farBody = band(FAR[0], FAR[1], "#BFDCD2");
{
  const rand = rng(7);
  for (let x = 30; x < W; x += 95 + rand() * 60) {
    const y = ridgeY(x, ...FAR) + 4;
    farBody += palm(x, y, 38 + rand() * 26, "#A6CCBF", (rand() - 0.5) * 14);
  }
}
const far = svg(farBody);

const MID = [600, [[10, 0.003, 3], [6, 0.009, 1]]];
let midBody = band(MID[0], MID[1], "#B4DD93");
// paddy plots: alternating strips with light bunds between them
midBody += band(MID[0] + 34, [[9, 0.0032, 2.6], [5, 0.01, 0.4]], "#A3D47F");
midBody += band(MID[0] + 70, [[9, 0.0034, 2.2], [5, 0.0095, 1.4]], "#B9E098");
midBody += band(MID[0] + 108, [[8, 0.0036, 1.8], [4, 0.0105, 2.1]], "#A6D681");
for (const off of [34, 70, 108]) midBody += contour(MID[0] + off, [[9, 0.0033, 2.4], [5, 0.01, 1]], "#D6EFBA", 3, ' opacity="0.9"');
for (const [x, h, lean] of [[140, 120, -10], [430, 95, 8], [760, 100, -6], [960, 105, 10], [1330, 125, -8], [1520, 90, 6]]) {
  midBody += palm(x, ridgeY(x, ...MID) + 6, h, "#6FAA6A", lean);
}
const mid = svg(midBody);

const NEAR = [700, [[12, 0.0025, 5], [7, 0.008, 2]]];
let nearBody = band(NEAR[0], NEAR[1], "#8DCB6F");
{
  // three drip lines across the field, plants along each, a drop under every plant
  const rows = [
    [34, 64, 9], [76, 74, 12], [120, 88, 16],
  ];
  rows.forEach(([off, gap, size], ri) => {
    const waves = [[12 - ri, 0.0026, 5 - ri * 0.2], [7, 0.008, 2 + ri * 0.3]];
    nearBody += contour(NEAR[0] + off, waves, "#3E6B45", 2.2 + ri * 0.8);
    for (let x = (ri % 2) * gap * 0.5; x < W + 20; x += gap) {
      const y = ridgeY(x, NEAR[0] + off, waves);
      nearBody += sprout(x, y - 1, size, ri % 2 ? "#4C9850" : "#56A35A");
      nearBody += `<circle cx="${r1(x + size * 0.15)}" cy="${r1(y + 4 + ri)}" r="${r1(2 + ri * 0.7)}" fill="#3FA3DA"/>`;
    }
  });
}
const near = svg(nearBody);

const FRONT = [842, [[10, 0.004, 7], [5, 0.013, 4]]];
let frontBody = band(FRONT[0], FRONT[1], "#6FB860");
{
  const rand = rng(11);
  for (let x = 10; x < W; x += 45 + rand() * 40) {
    const y = ridgeY(x, ...FRONT) + 3;
    const h = 16 + rand() * 18;
    frontBody += `<path d="M${r1(x - 7)},${r1(y)} q2,-${r1(h * 0.6)} -4,-${r1(h)} M${r1(x)},${r1(y)} q1,-${r1(h * 0.7)} 2,-${r1(h * 1.15)} M${r1(x + 7)},${r1(y)} q-1,-${r1(h * 0.6)} 5,-${r1(h * 0.95)}" fill="none" stroke="#5AA552" stroke-width="3" stroke-linecap="round"/>`;
  }
}
const front = svg(frontBody);

mkdirSync(OUT, { recursive: true });
for (const [name, content] of Object.entries({ sky, far, mid, near, front })) {
  writeFileSync(new URL(`${name}.svg`, OUT), content);
  console.log(`${name}.svg  ${(content.length / 1024).toFixed(1)} KB`);
}
