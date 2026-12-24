// Draws the homepage hero landscape: five SVG layers in public/scene/, stacked
// and moved at different speeds on scroll (StoryHero). Godavari-delta farmland
// around Eluru at sunrise: a warm sky with the sun on the horizon, a hazy far
// tree line, paddy plains watered by rain guns, a drip-irrigated field, and grass in front.
//
// The look is soft and painted rather than flat: every hill is a gradient that
// is lit along its top edge, paddy rows narrow towards the horizon, and things
// fade into haze with distance.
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
  return `<path d="${smooth(ridgePoints(base, waves))} L${W + 60},${H} L-60,${H} Z" fill="${fill}"${extra}/>`;
}

/** A line that follows a ridge shape (field bunds, drip lines, lit hill edges). */
function contour(base, waves, stroke, width, extra = "") {
  return `<path d="${smooth(ridgePoints(base, waves))}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"${extra}/>`;
}

/** Vertical gradient for a hill: lit at the top, deeper at the foot. */
function hillGrad(id, top, bottom) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>`;
}

/**
 * Paddy rows seen from the side: offsets below the ridge that grow towards the
 * viewer (k/n raised to a power), so the rows bunch up at the horizon.
 */
function rowOffsets(depth, n, power = 1.9) {
  return Array.from({ length: n }, (_, k) => depth * ((k + 1) / n) ** power);
}

/** Coconut palm: a curved trunk and leaf-shaped fronds that droop under their weight. */
function palm(x, y, h, color, lean, seed = 1) {
  const rand = rng(seed * 97 + Math.round(x));
  const tx = x + lean;
  const ty = y - h;
  const tw = Math.max(1.4, h * 0.045);
  let s = `<path d="M${r1(x - tw * 0.7)},${r1(y)} Q${r1(x + lean * 0.15 - tw * 0.4)},${r1(y - h * 0.55)} ${r1(tx - tw * 0.35)},${r1(ty)} L${r1(tx + tw * 0.35)},${r1(ty)} Q${r1(x + lean * 0.15 + tw * 0.4)},${r1(y - h * 0.55)} ${r1(x + tw * 0.7)},${r1(y)} Z" fill="${color}"/>`;
  for (const deg of [-168, -142, -116, -92, -66, -40, -14, 10]) {
    const a = ((deg + (rand() - 0.5) * 12) * Math.PI) / 180;
    const L = h * (0.36 + rand() * 0.12);
    const ex = tx + L * Math.cos(a);
    const ey = ty + L * Math.sin(a) + L * 0.62;
    const cx = tx + L * 0.6 * Math.cos(a);
    const cy = ty + L * 0.6 * Math.sin(a) - L * 0.1;
    const dx = ex - tx;
    const dy = ey - ty;
    const len = Math.hypot(dx, dy) || 1;
    const w = h * 0.05;
    const nx = (-dy / len) * w;
    const ny = (dx / len) * w;
    s += `<path d="M${r1(tx)},${r1(ty)} Q${r1(cx + nx)},${r1(cy + ny)} ${r1(ex)},${r1(ey)} Q${r1(cx - nx)},${r1(cy - ny)} ${r1(tx)},${r1(ty)} Z" fill="${color}"/>`;
  }
  return s;
}

/** Round orchard tree (mango, neem): three overlapping crowns on a short trunk. */
function tree(x, y, r, color, light) {
  return (
    `<rect x="${r1(x - r * 0.09)}" y="${r1(y - r * 0.9)}" width="${r1(r * 0.18)}" height="${r1(r * 0.9)}" fill="${color}"/>` +
    `<circle cx="${r1(x - r * 0.55)}" cy="${r1(y - r * 1.15)}" r="${r1(r * 0.7)}" fill="${color}"/>` +
    `<circle cx="${r1(x + r * 0.55)}" cy="${r1(y - r * 1.1)}" r="${r1(r * 0.72)}" fill="${color}"/>` +
    `<circle cx="${r1(x)}" cy="${r1(y - r * 1.6)}" r="${r1(r * 0.85)}" fill="${color}"/>` +
    (light ? `<circle cx="${r1(x - r * 0.25)}" cy="${r1(y - r * 1.9)}" r="${r1(r * 0.42)}" fill="${light}"/>` : "")
  );
}

/** Young crop plant: two leaves on a short stem. */
function sprout(x, y, size, color) {
  const l = size;
  return (
    `<path d="M${r1(x)},${r1(y)} q${r1(-l * 0.9)},${r1(-l * 0.25)} ${r1(-l * 1.05)},${r1(-l * 1.05)} q${r1(l * 0.75)},${r1(l * 0.15)} ${r1(l * 1.05)},${r1(l * 1.05)}Z" fill="${color}"/>` +
    `<path d="M${r1(x)},${r1(y)} q${r1(l * 0.9)},${r1(-l * 0.25)} ${r1(l * 1.05)},${r1(-l * 1.05)} q${r1(-l * 0.75)},${r1(l * 0.15)} ${r1(-l * 1.05)},${r1(l * 1.05)}Z" fill="${color}"/>`
  );
}

/** Soft cloud: overlapping ellipses that fade at the edge, no hard outline. */
function cloud(x, y, s) {
  return [
    [0, 0, 150, 34],
    [-70, -14, 80, 36],
    [40, -30, 90, 44],
    [110, -6, 70, 28],
  ]
    .map(([dx, dy, rx, ry]) => `<ellipse cx="${r1(x + dx * s)}" cy="${r1(y + dy * s)}" rx="${r1(rx * s)}" ry="${r1(ry * s)}" fill="url(#cloud)"/>`)
    .join("");
}

function svg(body, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">${defs ? `<defs>${defs}</defs>` : ""}${body}</svg>\n`;
}

/* ── Layers ──────────────────────────────────────────────────────────────
   A portrait phone shows only the middle slice of the 1600-wide canvas
   (x ≈ 590–1010), and the words and buttons sit over the middle on every
   screen. So the sun is in the middle, and palms and trees stay at the sides
   where they frame the words instead of standing behind them. */

const SUN_X = 800;

const sky = svg(
  `<rect width="${W}" height="${H}" fill="url(#sky)"/>
   <circle cx="${SUN_X}" cy="610" r="520" fill="url(#glow)"/>
   <circle cx="${SUN_X}" cy="610" r="70" fill="url(#sun)"/>`,
  `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
     <stop offset="0" stop-color="#8CC8EA"/><stop offset="0.32" stop-color="#BFE2F3"/>
     <stop offset="0.56" stop-color="#EAF0E6"/><stop offset="0.68" stop-color="#FBEBD0"/>
     <stop offset="1" stop-color="#F9DDB2"/>
   </linearGradient>
   <radialGradient id="glow"><stop offset="0" stop-color="#FFE3B3" stop-opacity="0.95"/><stop offset="0.45" stop-color="#FDEBCF" stop-opacity="0.45"/><stop offset="1" stop-color="#FDEBCF" stop-opacity="0"/></radialGradient>
   <radialGradient id="sun"><stop offset="0" stop-color="#FFF8E8"/><stop offset="0.7" stop-color="#FFE9BE"/><stop offset="1" stop-color="#FFE2AC" stop-opacity="0"/></radialGradient>
`
);

// Clouds: their own layer, so the page can let them drift slowly (StoryHero).
const clouds = svg(
  `${cloud(230, 170, 1.15)}${cloud(1330, 120, 1)}${cloud(1480, 330, 0.6)}${cloud(120, 380, 0.55)}${cloud(760, 90, 0.7)}`,
  `<radialGradient id="cloud"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.85"/><stop offset="0.65" stop-color="#FFFFFF" stop-opacity="0.45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>`
);

/* Animated layers. The motion is CSS inside the SVG, which browsers run even
   when the SVG is shown as an <img>, so it costs no JavaScript; each file also
   stops its own motion for visitors who ask for reduced motion. */
const still = "@media (prefers-reduced-motion: reduce) { * { animation: none !important; } }";

// Birds: a loose flock crossing the upper sky, each flapping at its own pace.
let birdsBody = "";
{
  const flock = [[0, 0, 1], [38, 14, 0.8], [70, -6, 0.9], [22, 34, 0.7], [104, 20, 0.75]];
  flock.forEach(([dx, dy, sc], i) => {
    const w = 15 * sc;
    birdsBody += `<g transform="translate(${dx} ${dy})"><path class="wing" style="animation-delay:-${(i * 0.23).toFixed(2)}s" d="M${-w},0 Q${-w / 2},${-w * 0.55} 0,0 Q${w / 2},${-w * 0.55} ${w},0" fill="none" stroke="#3E5A66" stroke-width="2.2" stroke-linecap="round"/></g>`;
  });
}
const birds = svg(
  `<style>
     .flock { animation: fly 46s linear infinite; }
     .flock2 { animation: fly 60s linear infinite; animation-delay: -27s; }
     .wing { transform-box: fill-box; transform-origin: 50% 100%; animation: flap 0.9s ease-in-out infinite alternate; }
     @keyframes fly { from { transform: translate(-260px, 30px); } to { transform: translate(1880px, -40px); } }
     @keyframes flap { from { transform: scaleY(1); } to { transform: scaleY(-0.35); } }
     ${still}
   </style>
   <g class="flock" opacity="0.75"><g transform="translate(0 250)">${birdsBody}</g></g>
   <g class="flock2" opacity="0.55"><g transform="translate(0 150) scale(0.7)">${birdsBody}</g></g>`
);

// Far: a low hazy ridge with a tree line of palms and orchard trees.
const FAR = [612, [[9, 0.004, 1], [5, 0.011, 2]]];
let farBody = band(FAR[0], FAR[1], "url(#far)");
{
  const rand = rng(7);
  for (let x = 10; x < W; x += 34 + rand() * 46) {
    const y = ridgeY(x, ...FAR) + 3;
    // Thinner over the middle so the sun shows through.
    const nearSun = Math.abs(x - SUN_X) < 170;
    if (nearSun && rand() < 0.65) continue;
    farBody += rand() < 0.45
      ? palm(x, y, 22 + rand() * 18, "#ADCBC4", (rand() - 0.5) * 8, 3)
      : tree(x, y, 7 + rand() * 6, "#B4D1C7");
  }
}
farBody += contour(FAR[0] + 2, FAR[1], "#E6F0E8", 2, ' opacity="0.7"');
const far = svg(farBody, hillGrad("far", "#C3DCD1", "#D3E5D6"));

// Mid: paddy plains, rows narrowing to the horizon, with palms and orchard trees.
const MID = [652, [[8, 0.003, 3], [5, 0.009, 1]]];
let midBody = band(MID[0], MID[1], "url(#mid)");
rowOffsets(150, 9).forEach((off, k) => {
  const waves = [[8 + k * 0.4, 0.003, 3 - k * 0.05], [5, 0.009, 1 + k * 0.04]];
  midBody += band(MID[0] + off, waves, k % 2 ? "#B9DD8E" : "#ADD681", ' opacity="0.55"');
  midBody += contour(MID[0] + off, waves, "#E3F2C9", 1 + k * 0.25, ' opacity="0.75"');
});
for (const [x, h, lean] of [[90, 150, -10], [210, 118, 8], [330, 96, -6], [1240, 104, 9], [1360, 136, -8], [1500, 168, 7]]) {
  midBody += palm(x, ridgeY(x, ...MID) + 18, h, "#5E9E66", lean, 5);
}
for (const [x, r] of [[440, 15], [500, 11], [1130, 12], [1170, 16]]) {
  midBody += tree(x, ridgeY(x, ...MID) + 8, r, "#79AE6E", "#8DBE7C");
}
midBody += contour(MID[0], MID[1], "#EEF7D6", 3, ' opacity="0.8"');
// Rain guns (StoryScene lays rainguns.svg over mid.svg at the same depth): five
// big guns on tripods across the paddy, as on a real farm. Each throws one long
// arc of water that slowly sweeps to and fro (a part circle, the way a rain gun
// turns), drops fall from the arc in a curtain, and mist hangs where it lands.
// A sweep is drawn as the arc foreshortening (scaleX) while the gun turns
// towards the viewer and back.
let gunsBody = "";
{
  // [x, ground y, size, throw direction (1 = to the right), sweep seconds]
  const guns = [
    [175, 724, 1, 1, 11],
    [480, 701, 0.7, 1, 9.5],
    [800, 692, 0.62, -1, 12.5],
    [1100, 703, 0.72, -1, 10],
    [1430, 726, 1, -1, 13],
  ];
  // Point on the cubic Bézier p0..p3 at t.
  const bez = (p, t) => [0, 1].map((k) => (1 - t) ** 3 * p[0][k] + 3 * (1 - t) ** 2 * t * p[1][k] + 3 * (1 - t) * t ** 2 * p[2][k] + t ** 3 * p[3][k]);
  guns.forEach(([x, gy, s, dir, secs], i) => {
    const h = 44 * s; // riser height: the gun sits on top
    const hubY = gy - h;
    const L = 250 * s; // how far the water is thrown
    // Wet ground the sweep covers (still, so it does not sweep itself).
    gunsBody += `<ellipse cx="${r1(x + dir * 0.6 * L)}" cy="${r1(gy + 2)}" rx="${r1(0.52 * L)}" ry="${r1(9 * s)}" fill="#86BF64" opacity="0.32"/>`;
    // Tripod and riser.
    const legTop = gy - h * 0.32;
    gunsBody += `<circle cx="${x}" cy="${r1(gy - 2 * s)}" r="${r1(2.2 * s)}" fill="#55656B"/>`;
    gunsBody += `<path d="M${x},${r1(legTop)} L${r1(x - 11 * s)},${gy} M${x},${r1(legTop)} L${r1(x + 11 * s)},${gy} M${x},${r1(legTop)} L${r1(x + 2 * s)},${r1(gy + 3 * s)}" stroke="#5E6E73" stroke-width="${r1(1.6 * s)}" stroke-linecap="round" fill="none"/>`;
    gunsBody += `<path d="M${x},${gy} L${x},${r1(hubY)}" stroke="#6E7E84" stroke-width="${r1(2.4 * s)}" stroke-linecap="round"/>`;
    // Everything that turns: drawn around the gun head at (0, 0).
    const N = [dir * 16 * s, -9.5 * s]; // nozzle
    const jet = [N, [N[0] + dir * 0.42 * L, N[1] - 0.26 * L], [N[0] + dir * 0.86 * L, N[1] - 0.3 * L], [N[0] + dir * L, h]];
    const d = `M${r1(jet[0][0])},${r1(jet[0][1])} C${jet.slice(1).map(([a, b]) => `${r1(a)},${r1(b)}`).join(" ")}`;
    let turn = "";
    // Water: soft haze, a pale blue edge so the jet shows against the light
    // sky, a white core fading as the stream breaks up, and pulses running out.
    // Spray plume: widens as the stream flies and breaks up.
    const up = [];
    const down = [];
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      const [px, py] = bez(jet, t);
      const [qx, qy] = bez(jet, Math.min(1, t + 0.01));
      const len = Math.hypot(qx - px, qy - py) || 1;
      const [nx, ny] = [-(qy - py) / len, (qx - px) / len];
      const w = (0.8 + 10 * t ** 1.5) * s;
      up.push(`${r1(px + nx * w)},${r1(py + ny * w)}`);
      down.push(`${r1(px - nx * w * 1.2)},${r1(py - ny * w * 1.2)}`);
    }
    turn += `<path d="M${up.join(" L")} L${down.reverse().join(" L")} Z" fill="url(#${dir > 0 ? "plumeR" : "plumeL"})"/>`;
    // Curtain: the water falling from the far half of the arc to the ground.
    const curtain = [];
    for (let k = 0; k <= 12; k++) curtain.push(bez(jet, 0.5 + k * 0.5 / 12));
    turn += `<path d="M${curtain.map(([a, b]) => `${r1(a)},${r1(b)}`).join(" L")} L${r1(curtain[12][0] + dir * 5 * s)},${r1(h)} L${r1(curtain[0][0] + dir * 5 * s)},${r1(h)} Z" fill="url(#curtain)"/>`;
    turn += `<path d="${d}" fill="none" stroke="#8FCBEA" stroke-width="${r1(4.6 * s)}" stroke-linecap="round" opacity="0.5"/>`;
    turn += `<path d="${d}" fill="none" stroke="url(#${dir > 0 ? "jetR" : "jetL"})" stroke-width="${r1(2.6 * s)}" stroke-linecap="round"/>`;
    turn += `<path class="flow" style="animation-delay:-${r1(i * 0.37)}s" d="${d}" fill="none" stroke="#FFFFFF" stroke-width="${r1(2.8 * s)}" stroke-linecap="round" stroke-dasharray="5 14" opacity="0.9"/>`;
    // Curtain of drops falling from the far half of the arc.
    [0.5, 0.58, 0.66, 0.74, 0.81, 0.88, 0.94].forEach((t, k) => {
      const [px, py] = bez(jet, t);
      turn += `<path class="rain" style="animation-delay:-${r1((i * 3 + k) * 0.17)}s" d="M${r1(px)},${r1(py)} L${r1(px + dir * 5 * s)},${r1(h)}" stroke="#F4FBFF" stroke-width="${r1(1.6 * s)}" stroke-linecap="round" stroke-dasharray="2.5 7.5" opacity="0.8"/>`;
    });
    // The stream breaks into drops near its end: a loose fan that falls away.
    const rand = rng(31 + i);
    for (let k = 0; k < 9; k++) {
      const [px, py] = bez(jet, 0.68 + k * 0.035);
      const ox = (rand() - 0.5) * 16 * s;
      const oy = (rand() - 0.3) * 10 * s;
      turn += `<circle class="drop" style="animation-delay:-${r1(rand() * 1.4)}s" cx="${r1(px + ox)}" cy="${r1(py + oy)}" r="${r1((1 + rand() * 0.9) * s)}" fill="#FFFFFF" opacity="0.85"/>`;
    }
    turn += `<ellipse class="mist" style="animation-delay:-${r1(i * 0.6)}s" cx="${r1(N[0] + dir * 0.9 * L)}" cy="${r1(h - 3 * s)}" rx="${r1(0.2 * L)}" ry="${r1(16 * s)}" fill="url(#mist)"/>`;
    // Gun head: body, barrel and the swinging drive arm.
    turn += `<path d="M${r1(-dir * 4 * s)},${r1(1.5 * s)} L${r1(N[0])},${r1(N[1])}" stroke="#44545A" stroke-width="${r1(3.8 * s)}" stroke-linecap="round"/>`;
    turn += `<path d="M${r1(dir * 5 * s)},${r1(-7 * s)} L${r1(dir * 12 * s)},${r1(-12 * s)}" stroke="#44545A" stroke-width="${r1(1.4 * s)}" stroke-linecap="round"/>`;
    turn += `<circle r="${r1(2.6 * s)}" fill="#3B494E"/>`;
    gunsBody += `<g transform="translate(${x} ${r1(hubY)})"><g class="sweep" style="animation-duration:${secs}s;animation-delay:-${r1(i * 2.3)}s">${turn}</g></g>`;
  });
}
const rainguns = svg(
  `<style>
     .sweep { transform-origin: 0 0; animation: sweep ease-in-out infinite; }
     .flow { animation: flow 1.1s linear infinite; }
     .rain { animation: rain 0.8s linear infinite; }
     .mist { animation: mist 2.6s ease-in-out infinite alternate; }
     .drop { transform-box: fill-box; animation: drop 1.4s ease-in infinite; }
     @keyframes sweep { 0%, 6% { transform: scaleX(1); } 50%, 56% { transform: scaleX(0.4); } 100% { transform: scaleX(1); } }
     @keyframes flow { to { stroke-dashoffset: -76; } }
     @keyframes rain { to { stroke-dashoffset: -40; } }
     @keyframes mist { from { opacity: 0.5; } to { opacity: 0.9; } }
     @keyframes drop { 0% { transform: translateY(0); opacity: 0; } 15% { opacity: 0.9; } 100% { transform: translateY(26px); opacity: 0; } }
     ${still}
   </style>${gunsBody}`,
  `<linearGradient id="jetR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="0.65" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.15"/></linearGradient>` +
    `<linearGradient id="jetL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"/><stop offset="0.65" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.15"/></linearGradient>` +
    `<linearGradient id="plumeR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.6"/><stop offset="0.6" stop-color="#F2FAFE" stop-opacity="0.38"/><stop offset="1" stop-color="#EAF6FC" stop-opacity="0.16"/></linearGradient>` +
    `<linearGradient id="plumeL" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.6"/><stop offset="0.6" stop-color="#F2FAFE" stop-opacity="0.38"/><stop offset="1" stop-color="#EAF6FC" stop-opacity="0.16"/></linearGradient>` +
    `<linearGradient id="curtain" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.32"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.06"/></linearGradient>` +
    `<radialGradient id="mist"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>`
);

const mid = svg(midBody, hillGrad("mid", "#CDE8A4", "#A7D27C"));

// Near: a drip-irrigated field. Rows follow the land and widen towards the viewer.
const NEAR = [742, [[10, 0.0025, 5], [6, 0.008, 2]]];
let nearBody = band(NEAR[0], NEAR[1], "url(#near)");
{
  const offs = rowOffsets(150, 4, 1.45);
  offs.forEach((off, ri) => {
    const waves = [[10 + ri, 0.0026, 5 - ri * 0.2], [6 + ri * 0.5, 0.008, 2 + ri * 0.3]];
    const size = 6 + ri * 3.2;
    const gap = 42 + ri * 16;
    nearBody += band(NEAR[0] + off - 10 - ri * 2, waves, "#93C96D", ' opacity="0.35"');
    nearBody += contour(NEAR[0] + off, waves, "#2F4D3B", 1.4 + ri * 0.7);
    for (let x = (ri % 2) * gap * 0.5; x < W + 20; x += gap) {
      const y = ridgeY(x, NEAR[0] + off, waves);
      nearBody += sprout(x, y - 1, size, ri % 2 ? "#4A9A52" : "#56A65B");
      nearBody += `<circle cx="${r1(x + size * 0.2)}" cy="${r1(y + 3 + ri)}" r="${r1(1.6 + ri * 0.6)}" fill="#3FA3DA"/>`;
    }
  });
}
nearBody += contour(NEAR[0], NEAR[1], "#D6EDB4", 3, ' opacity="0.85"');
const near = svg(nearBody, hillGrad("near", "#A9D883", "#86C163"));

// Front: grass along the bottom edge, with a few broad leaves at the corners.
const FRONT = [862, [[8, 0.004, 7], [4, 0.013, 4]]];
let frontBody = band(FRONT[0], FRONT[1], "url(#front)");
{
  const rand = rng(11);
  for (let x = 6; x < W; x += 26 + rand() * 30) {
    const y = ridgeY(x, ...FRONT) + 4;
    const h = 14 + rand() * 20;
    frontBody += `<path d="M${r1(x - 6)},${r1(y)} q2,-${r1(h * 0.6)} -4,-${r1(h)} M${r1(x)},${r1(y)} q1,-${r1(h * 0.7)} 2,-${r1(h * 1.15)} M${r1(x + 6)},${r1(y)} q-1,-${r1(h * 0.6)} 5,-${r1(h * 0.95)}" fill="none" stroke="#5BA650" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  for (const [x, s] of [[40, 34], [120, 24], [1500, 30], [1570, 40]]) {
    frontBody += sprout(x, ridgeY(x, ...FRONT) + 10, s, "#4F9A4A");
  }
}
const front = svg(frontBody, hillGrad("front", "#74B85C", "#5FA24C"));

// Sunrise numbers section (storysunrise.tsx): two dark ridges with palms,
// standing against the sky as the sun comes up behind them. Its own wide,
// short canvas (1600×360), anchored to the bottom of the section.
const DUSK_H = 360;
const BACK = [150, [[16, 0.0035, 1.4], [9, 0.009, 0.3]]];
const FRONT_RIDGE = [236, [[12, 0.003, 4], [7, 0.011, 1.2]]];
let duskBody = band(BACK[0], BACK[1], "#123049");
{
  const rand = rng(23);
  for (let x = 20; x < W; x += 60 + rand() * 80) {
    if (Math.abs(x - SUN_X) < 140) continue; // leave the sunrise clear
    const y = ridgeY(x, ...BACK) + 4;
    duskBody += rand() < 0.5 ? palm(x, y, 34 + rand() * 22, "#123049", (rand() - 0.5) * 10, 9) : tree(x, y, 9 + rand() * 6, "#123049");
  }
}
duskBody += band(FRONT_RIDGE[0], FRONT_RIDGE[1], "#0A1B27");
// Two near the middle frame the sun on a phone, which shows only x ≈ 600–1000.
for (const [x, h, lean] of [[70, 150, -9], [190, 112, 7], [632, 92, -7], [972, 104, 8], [1380, 120, -6], [1510, 160, 8]]) {
  duskBody += palm(x, ridgeY(x, ...FRONT_RIDGE) + 10, h, "#0A1B27", lean, 13);
}
const duskridge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${DUSK_H}" preserveAspectRatio="xMidYMax slice">${duskBody}</svg>\n`;

mkdirSync(OUT, { recursive: true });
for (const [name, content] of Object.entries({ sky, clouds, birds, far, mid, rainguns, near, front, duskridge })) {
  writeFileSync(new URL(`${name}.svg`, OUT), content);
  console.log(`${name}.svg  ${(content.length / 1024).toFixed(1)} KB`);
}
