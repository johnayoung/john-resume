// Render every ```mermaid fence in content/blog/*.md to a themed, inline-ready SVG.
//
// Author-time, not CI: the SVGs are committed under static/diagrams/ and the code-block
// render hook (layouts/_default/_markup/render-codeblock.html) inlines them by content
// hash, so the site ships no diagram JavaScript and diagrams work without JS.
//
// Colors: mermaid renders with sentinel hex values that are then rewritten to the Ledger
// CSS custom properties (var(--ink), var(--paper), ...), so diagrams follow light/dark
// mode with the rest of the page. Fonts: labels are measured with Newsreader loaded, the
// same face the page uses, so wrapped labels fit.
//
// Usage (from the repo root):
//   (cd scripts/diagrams && npm ci)          # once
//   node scripts/diagrams/render.mjs         # render new/changed diagrams, prune stale ones
//   node scripts/diagrams/render.mjs --check # exit 1 if any fence lacks a rendered SVG
//
// Requires Chrome/Chromium (CHROME_PATH, else /usr/bin/google-chrome) and network access
// to Google Fonts at render time.

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, unlinkSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const CONTENT = join(ROOT, "content/blog");
const OUT = join(ROOT, "static/diagrams");
const CHECK = process.argv.includes("--check");

// Sentinel colors -> Ledger tokens. Every theme variable mermaid reads is pinned to a
// sentinel so it cannot derive an off-palette shade; any hex left after the rewrite fails.
const SENTINELS = {
  "#0a0a01": "var(--surface)", // node fill
  "#0a0a02": "var(--ink)",     // node border, text
  "#0a0a03": "var(--secondary)", // edges, arrowheads
  "#0a0a04": "var(--paper)",   // edge-label background, canvas
  "#0a0a05": "var(--leaf)",    // cluster fill
  "#0a0a06": "var(--hairline)", // cluster border
};
const THEME = {
  background: "#0a0a04",
  primaryColor: "#0a0a01", primaryBorderColor: "#0a0a02", primaryTextColor: "#0a0a02",
  secondaryColor: "#0a0a01", secondaryBorderColor: "#0a0a02", secondaryTextColor: "#0a0a02",
  tertiaryColor: "#0a0a01", tertiaryBorderColor: "#0a0a02", tertiaryTextColor: "#0a0a02",
  mainBkg: "#0a0a01", nodeBorder: "#0a0a02", nodeTextColor: "#0a0a02", textColor: "#0a0a02",
  lineColor: "#0a0a03", defaultLinkColor: "#0a0a03", arrowheadColor: "#0a0a03",
  edgeLabelBackground: "#0a0a04", labelBackground: "#0a0a04",
  clusterBkg: "#0a0a05", clusterBorder: "#0a0a06", titleColor: "#0a0a02",
  fontFamily: "Newsreader, Georgia, serif", fontSize: "17px",
};

// Hugo's render hook sees .Inner: the fence body without its trailing newline. Hash the
// same string so the hook can find the file with `substr (md5 .Inner) 0 12`.
export const idFor = (inner) => createHash("md5").update(inner).digest("hex").slice(0, 12);

function fences() {
  const found = [];
  for (const f of readdirSync(CONTENT).filter((n) => n.endsWith(".md"))) {
    const lines = readFileSync(join(CONTENT, f), "utf8").split("\n");
    for (let i = 0; i < lines.length; i++) {
      if (!/^```mermaid\b/.test(lines[i])) continue;
      const body = [];
      let j = i + 1;
      for (; j < lines.length && lines[j] !== "```"; j++) body.push(lines[j]);
      const inner = body.join("\n");
      found.push({ slug: f.replace(/\.md$/, ""), line: i + 1, inner, id: idFor(inner) });
      i = j;
    }
  }
  return found;
}

const all = fences();
mkdirSync(OUT, { recursive: true });
const missing = all.filter((d) => !existsSync(join(OUT, `${d.id}.svg`)));

if (CHECK) {
  for (const d of missing) console.error(`MISSING ${d.slug}:${d.line} -> static/diagrams/${d.id}.svg (run node scripts/diagrams/render.mjs)`);
  console.log(`diagrams: ${all.length} fence(s), ${missing.length} unrendered`);
  process.exit(missing.length ? 1 : 0);
}

if (missing.length) {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/google-chrome" });
  const page = await browser.newPage();
  await page.setContent(`<!doctype html><html><head>
    <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap" rel="stylesheet">
    </head><body style="font-family:Newsreader"><span style="font-family:Newsreader">fonts</span></body></html>`, { waitUntil: "networkidle" });
  await page.addScriptTag({ path: join(HERE, "node_modules/mermaid/dist/mermaid.min.js") });
  await page.evaluate(async (theme) => {
    await document.fonts.load('17px "Newsreader"');
    await document.fonts.ready;
    window.mermaid.initialize({ startOnLoad: false, theme: "base", themeVariables: theme,
      securityLevel: "strict", flowchart: { htmlLabels: true, curve: "basis", padding: 14, wrappingWidth: 220 } });
  }, THEME);

  for (const d of missing) {
    let svg = await page.evaluate(async ([id, src]) => (await window.mermaid.render(id, src)).svg, [`dg-${d.id}`, d.inner]);
    for (const [hex, token] of Object.entries(SENTINELS)) svg = svg.replace(new RegExp(hex, "gi"), token);
    // Hand typography to the page: the inline SVG inherits the article's Newsreader.
    svg = svg.replace(/font-family:[^;"}]*;/g, "font-family:var(--serif);");
    const stray = [...new Set(svg.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b|rgb\([^)]*\)/gi) || [])]
      .filter((c) => !/^#(000|fff|000000|ffffff)$/i.test(c));
    if (stray.length) console.warn(`WARN ${d.slug}:${d.line} off-palette colors left: ${stray.join(" ")}`);
    writeFileSync(join(OUT, `${d.id}.svg`), svg + "\n");
    console.log(`rendered ${d.slug}:${d.line} -> static/diagrams/${d.id}.svg`);
  }
  await browser.close();
}

// Prune SVGs no fence references any more.
const live = new Set(all.map((d) => `${d.id}.svg`));
for (const f of readdirSync(OUT).filter((n) => n.endsWith(".svg") && !live.has(n))) {
  unlinkSync(join(OUT, f));
  console.log(`pruned static/diagrams/${f}`);
}
console.log(`diagrams: ${all.length} fence(s), ${missing.length} rendered this run`);
