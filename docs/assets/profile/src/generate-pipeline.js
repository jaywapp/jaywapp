// Generates the "Pipeline" profile banner and link buttons in docs/assets/profile/.
// The heading and buttons are outlined to paths from JetBrains Mono (OFL), so GitHub renders it without loading fonts.
//
// Run from any folder that has the two packages installed:
//   npm i opentype.js@1.3.4 @fontsource/jetbrains-mono
//   node <repo>/docs/assets/profile/src/generate-pipeline.js
const fs = require('fs');
const path = require('path');
const { createRequire } = require('module');
const req = createRequire(path.join(process.cwd(), 'noop.js'));
const opentype = req('opentype.js');

const OUT = path.join(__dirname, '..');
const fontDir = path.join(path.dirname(req.resolve('@fontsource/jetbrains-mono/package.json')), 'files');
const F = (w) => opentype.loadSync(path.join(fontDir, `jetbrains-mono-latin-${w}-normal.woff`));
const font = { jb5: F(500), jb7: F(700), jb8: F(800) };

const r = (n) => Math.round(n * 100) / 100;

function layout(f, str, size, ls = 0) {
  const sc = size / f.unitsPerEm;
  const glyphs = f.stringToGlyphs(str);
  const adv = glyphs.map((g, i) => {
    let a = g.advanceWidth * sc;
    if (i < glyphs.length - 1) a += f.getKerningValue(g, glyphs[i + 1]) * sc + ls * size;
    return a;
  });
  return { glyphs, adv, w: adv.reduce((s, a) => s + a, 0) };
}
const measure = (f, str, size, ls) => layout(f, str, size, ls).w;

function tx(f, str, x, y, size, o = {}) {
  const { glyphs, adv, w } = layout(f, str, size, o.ls);
  let cx = o.anchor === 'end' ? x - w : o.anchor === 'middle' ? x - w / 2 : x;
  let d = '';
  glyphs.forEach((g, i) => {
    d += g.getPath(cx, y, size).toPathData(1);
    cx += adv[i];
  });
  return `<path d="${d}" fill="${o.fill}"/>`;
}

// A line made of differently styled segments.
function run(segs, x, y) {
  let cx = x, svg = '';
  for (const s of segs) {
    svg += tx(s.f, s.str, cx, y, s.size, { fill: s.fill });
    cx += measure(s.f, s.str, s.size);
  }
  return svg;
}

// Largest size up to `max` at which `str` fits in `maxW`.
function fit(f, str, maxW, max, ls) {
  const w = measure(f, str, max, ls);
  return w <= maxW ? max : Math.floor((max * maxW) / w);
}

const wrap = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`;
const save = (name, svg) => fs.writeFileSync(path.join(OUT, name), svg);

const TITLE = 'Jaywapp / Junyoung Park. I build what builders need. Developer Tools, Internal Platforms, AI &amp; Agents.';
// GitHub's own light and dark palette, so the card sits inside the page.
const GH = {
  light: { bg: '#ffffff', fg: '#1f2328', muted: '#59636e', border: '#d1d9e0', subtle: '#f6f8fa', green: '#1a7f37', okFill: '#1a7f37', amber: '#9a6700' },
  dark: { bg: '#0d1117', fg: '#f0f6fc', muted: '#9198a1', border: '#3d444d', subtle: '#151b23', green: '#3fb950', okFill: '#238636', amber: '#d29922' },
};

// An embedded SVG inherits the page's color-scheme, even when the OS theme differs.
const palette = Object.keys(GH.light);
GH.auto = Object.fromEntries(palette.map(k => [k, `var(--${k},${GH.light[k]})`]));
const darkColors = palette.map(k => `--${k}:${GH.dark[k]}`).join(';');
const themeStyle = `<style>@media (prefers-color-scheme: dark){:root{${darkColors}}}</style>`;

const arrowNE = (x, y, s, color, sw) =>
  `<path d="M${r(x)} ${r(y + s)}L${r(x + s)} ${r(y)}M${r(x + s * 0.3)} ${r(y)}H${r(x + s)}V${r(y + s * 0.7)}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const check = (cx, cy, color) =>
  `<path d="M${r(cx - 4.4)} ${r(cy + 0.3)}l3 3.1l5.8 -6.6" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;

// Keep labels readable with a fixed advance even without a local developer font.
function label(str, x, y, size, color, end = false) {
  const escaped = str.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
  return `<text x="${x}" y="${y}" font-family="JetBrains Mono,Consolas,monospace" font-weight="${end ? 500 : 700}" font-size="${size}" text-anchor="${end ? 'end' : 'start'}" textLength="${r(str.length * size * 0.6)}" lengthAdjust="spacingAndGlyphs" fill="${color}">${escaped}</text>`;
}

const STAGES = [
  { name: 'Developer Tools', sub: 'C# · .NET' },
  { name: 'Internal Platforms', sub: 'CI/CD' },
  { name: 'AI & Agents', sub: 'active', active: true },
];

function banner(t, mobile) {
  const c = GH[t];
  const icon = (cx, cy, active) => active
    ? `<circle cx="${cx}" cy="${cy}" r="10" fill="${c.green}" opacity="0.16"/><circle cx="${cx}" cy="${cy}" r="5" fill="${c.green}"/>`
    : `<circle cx="${cx}" cy="${cy}" r="10" fill="${c.okFill}"/>${check(cx, cy, '#ffffff')}`;
  const header = (W, P, cy, size) => {
    const pw = measure(font.jb7, 'passing', size);
    return (
      `<circle cx="${P + 5}" cy="${cy}" r="5" fill="${c.green}"/>` +
      run([
        { f: font.jb7, str: 'jaywapp', size, fill: c.fg },
        { f: font.jb5, str: ' / main', size, fill: c.muted },
      ], P + (mobile ? 18 : 20), cy + 4.5 - (mobile ? 0.5 : 0)) +
      tx(font.jb7, 'passing', W - P, cy + 4.5 - (mobile ? 0.5 : 0), size, { fill: c.green, anchor: 'end' }) +
      check(W - P - pw - 12, cy, c.green)
    );
  };

  if (!mobile) {
    const W = 846, H = 300, P = 24;
    let b = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${c.subtle}" stroke="${c.border}"/>`;
    b += header(W, P, 22.5, 13);
    b += `<path d="M0.5 45H${W - 0.5}" stroke="${c.border}"/>`;
    b += tx(font.jb8, 'I build what', P - 2, 110, 44, { ls: -0.03, fill: c.fg });
    const l2 = measure(font.jb8, 'builders need.', 44, -0.03);
    b += tx(font.jb8, 'builders need.', P - 2, 162, 44, { ls: -0.03, fill: c.fg });
    b += `<rect x="${r(P + l2 + 8)}" y="126" width="22" height="42" rx="2" fill="${c.green}"/>`;
    const gap = 36, sw = (W - P * 2 - gap * 2) / 3, sy = 200, sh = 46;
    STAGES.forEach((s, i) => {
      const x = P + i * (sw + gap);
      if (i > 0) b += `<path d="M${r(x - gap)} ${sy + sh / 2}H${r(x)}" stroke="${c.border}" stroke-width="2"/>`;
      b += `<rect x="${r(x)}" y="${sy}" width="${r(sw)}" height="${sh}" rx="${sh / 2}" fill="${c.bg}" stroke="${c.border}"/>`;
      b += icon(x + 23, sy + sh / 2, s.active);
      b += label(s.name, x + 42, sy + 28, 13, c.fg);
      b += label(s.sub, x + sw - 14, sy + 27, 11, s.active ? c.green : c.muted, true);
    });
    b += label('since 2017.03 · AI & Developer Productivity Engineer', P, 279, 11.5, c.muted);
    return wrap(W, H, b, TITLE);
  }

  const W = 360, H = 328, P = 16;
  let b = `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="10" fill="${c.subtle}" stroke="${c.border}"/>`;
  b += header(W, P, 20.5, 12);
  b += `<path d="M0.5 41H${W - 0.5}" stroke="${c.border}"/>`;
  const size = fit(font.jb8, 'builders need.', W - P * 2 - 24, 34, -0.03);
  const y2 = 88 + size * 1.2;
  b += tx(font.jb8, 'I build what', P - 1, 88, size, { ls: -0.03, fill: c.fg });
  const l2 = measure(font.jb8, 'builders need.', size, -0.03);
  b += tx(font.jb8, 'builders need.', P - 1, y2, size, { ls: -0.03, fill: c.fg });
  b += `<rect x="${r(P + l2 + 6)}" y="${r(y2 - size * 0.82)}" width="16" height="${r(size * 0.98)}" rx="2" fill="${c.green}"/>`;
  const sy = 156, sh = 40, step = 48;
  STAGES.forEach((s, i) => {
    const y = sy + i * step;
    if (i > 0) b += `<path d="M${P + 21} ${y - (step - sh)}V${y}" stroke="${c.border}" stroke-width="2"/>`;
    b += `<rect x="${P}" y="${y}" width="${W - P * 2}" height="${sh}" rx="${sh / 2}" fill="${c.bg}" stroke="${c.border}"/>`;
    b += icon(P + 21, y + sh / 2, s.active);
    b += label(s.name, P + 41, y + 25, 14, c.fg);
    b += label(s.sub, W - P - 16, y + 24, 12, s.active ? c.green : c.muted, true);
  });
  b += label('AI & Developer Productivity Engineer', P, 313, 11, c.muted);
  return wrap(W, H, b, TITLE);
}

// Link button, shown at 144×44.
function button(t, label) {
  const c = GH[t], W = 144, H = 44;
  const s = label.toLowerCase();
  const tw = measure(font.jb7, s, 13.5);
  const x0 = (W - (tw + 16)) / 2;
  return wrap(W, H,
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="${(H - 1) / 2}" fill="${c.subtle}" stroke="${c.border}"/>` +
    tx(font.jb7, s, x0, 27, 13.5, { fill: c.fg }) + arrowNE(x0 + tw + 7, 17.5, 8, c.green, 1.8), label);
}

for (const t of ['light', 'dark', 'auto']) {
  const emit = (file, svg) => save(file, t === 'auto' ? svg.replace('</title>', '</title>' + themeStyle) : svg);
  emit(`pipeline-v1-${t}.svg`, banner(t, false));
  emit(`pipeline-v1-mobile-${t}.svg`, banner(t, true));
  for (const l of ['Portfolio', 'Writing', 'LinkedIn', 'Email']) emit(`link-${l.toLowerCase()}-v2-${t}.svg`, button(t, l));
}
console.log('done');
