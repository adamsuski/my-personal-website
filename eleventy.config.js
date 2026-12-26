import fs from "node:fs";
import { createHash } from "node:crypto";
import yaml from "js-yaml";
import sharp from "sharp";
import { views } from "./map.js";

const SITE = "https://adamsuski.com"; // the public address, used for search engines
const LATEST = 6; // how many updates the home page shows
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTHS_PL = ["sty","lut","mar","kwi","maj","cze","lip","sie","wrz","paź","lis","gru"];

// Address of a diary entry, such as diary.html#2026-07-santiago-chile
const entryId = (d) => `${d.date} ${d.title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// When an entry ends: "2026-12-18", or "2026-12" when no day is given. A visit counts from the month in "until".
const pad = (n) => String(n).padStart(2, "0");
const ends = (d) => String(d.end || (d.until ? `${String(d.date).slice(0, 4)}-${pad(MONTHS.indexOf(d.until) + 1)}` : d.date));
// An entry is ahead until its last day has passed. Without a day, a visit stays ahead through its last month and other entries leave when their month starts.
const isAhead = (d) => {
  const today = new Date().toISOString().slice(0, 10);
  const end = ends(d);
  if (end.length === 10) return end >= today;
  return d.until ? end >= today.slice(0, 7) : end > today.slice(0, end.length);
};

const photos = new Map();
const gallery = new Map();
const BLOG_PHOTOS = "src/photos/blog";

export default function (cfg) {
  // Copies src/photos to the site at a web-friendly size. Re-encoding also drops hidden data such as GPS location.
  cfg.on("eleventy.before", async () => {
    photos.clear();
    fs.mkdirSync("_site/photos", { recursive: true });
    for (const file of fs.readdirSync("src/photos").filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
      const out = file.replace(/\.\w+$/, "").replace(/[^\w-]+/g, "-") + ".jpg";
      const { width, height } = await sharp(`src/photos/${file}`)
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 82, progressive: true })
        .toFile(`_site/photos/${out}`);
      const thumb = `photos/small-${out}`;
      await sharp(`src/photos/${file}`).rotate().resize(144, 144, { position: "attention" }).jpeg({ quality: 78 }).toFile(`_site/${thumb}`);
      photos.set(file, { src: `photos/${out}`, thumb, width, height });
    }
  });
  // Photos added to blog posts: the same, in their own folder.
  cfg.on("eleventy.before", async () => {
    gallery.clear();
    if (!fs.existsSync(BLOG_PHOTOS)) return;
    fs.mkdirSync("_site/photos/blog", { recursive: true });
    for (const file of fs.readdirSync(BLOG_PHOTOS).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
      const { width, height } = await sharp(`${BLOG_PHOTOS}/${file}`)
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .toFile(`_site/photos/blog/${file}`);
      gallery.set(`/photos/blog/${file}`, { width, height });
    }
  });
  // The editor writes photo addresses from the root of the site. Posts sit one folder down, so this makes them relative.
  cfg.addFilter("postphotos", (html) => html.replace(/(<img[^>]* src=")\/photos\//g, "$1../photos/"));
  // Size of a photo in the gallery of a post.
  cfg.addFilter("size", (file) => {
    if (!gallery.has(file)) throw new Error(`A blog post uses the photo "${file}", but ${BLOG_PHOTOS} does not have it.`);
    return gallery.get(file);
  });
  // A post written in both languages is two files that name each other under "pair". Each language lists only its own.
  cfg.addFilter("mine", (items, code) => items.filter((i) => !(i.data || i).pair || ((i.data || i).lang || "en") === code));
  // A post marked as a draft stays off the site.
  cfg.addPreprocessor("drafts", "md", (data) => data.draft ? false : undefined);
  cfg.addFilter("photo", (p) => {
    const file = p.file || p;
    if (!photos.has(file)) throw new Error(`The diary uses the photo "${file}", but src/photos has no such JPG, PNG or WebP file.`);
    return photos.get(file);
  });
  cfg.addFilter("entryId", entryId);
  // Shows the Imperial logo in place of the linked name. Screen readers still hear the name.
  cfg.addFilter("logo", (html, path) => String(html).replace(/>Imperial College London<\/a>/g, ` class="logo"><svg viewBox="0 0 727 80" role="img" aria-label="Imperial College London"><path d="${path}"/></svg></a>`));
  // Adds a version to the address of a style or script file, so that browsers never pair a new page with an old file.
  cfg.addFilter("fresh", (file) => `${file}?v=${createHash("md5").update(fs.readFileSync(`src/${file}`)).digest("hex").slice(0, 8)}`);
  // Links to a publication get a preview: its title page if src/covers has one, otherwise a card with its details.
  let papers;
  cfg.on("eleventy.before", async () => {
    papers = new Map();
    fs.mkdirSync("_site/covers", { recursive: true });
    for (const p of yaml.load(fs.readFileSync("src/_data/publications.yaml", "utf8"))) {
      if (!p.url) continue;
      const paper = { ...p };
      if (p.cover) {
        if (!fs.existsSync(`src/covers/${p.cover}`)) throw new Error(`publications.yaml uses the cover "${p.cover}", but src/covers does not have it.`);
        paper.file = `covers/${p.cover.replace(/\.\w+$/, "")}.webp`;
        const { width, height } = await sharp(`src/covers/${p.cover}`).resize({ width: 960, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`_site/${paper.file}`);
        paper.size = `${width}x${height}`;
      }
      papers.set(p.url, paper);
    }
  });
  const attr = (text) => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  cfg.addTransform("previews", function (html) {
    const file = String(this.page.outputPath);
    if (!file.endsWith(".html")) return html;
    const pl = html.includes('<html lang="pl">');
    const root = "../".repeat(file.replace(/^.*?_site\//, "").split("/").length - 1);
    return html.replace(/<a href="([^"]+)"/g, (link, url) => {
      const p = papers.get(url.replace(/&amp;/g, "&"));
      if (!p) return link;
      if (p.file) return `${link} data-cover="${root}${p.file}" data-size="${p.size}"`;
      // The publications page already shows these details beside the link.
      if (file.endsWith("publications.html")) return link;
      const say = (key) => attr((pl && p[`${key}_pl`]) || p[key]);
      return `${link} data-paper="${say("title")}" data-authors="${say("authors")}" data-venue="${say("venue")}, ${p.year}"`;
    });
  });
  // Polish typography: a one-letter word such as "i" or "w" must not end a line.
  cfg.addTransform("polish", function (html) {
    if (!String(this.page.outputPath).endsWith(".html") || !html.includes('<html lang="pl">')) return html;
    return html.replace(/>[^<]+/g, (text) => text.replace(/(?<=[\s>(„])([aiouwz]) (?=\S)/gi, "$1\u00a0"));
  });

  // Full address of a page, given a link and the page it stands on.
  const full = (link, from) => new URL(link, new URL(from, SITE)).href.replace(/\/index\.html$/, "/");
  cfg.addFilter("full", full);
  // The list of pages that search engines read.
  cfg.on("eleventy.after", ({ results }) => {
    const pages = results.filter((r) => r.url && r.url !== false && String(r.outputPath).endsWith(".html")).map((r) => full(r.url, "/")).sort();
    // Each page lists its English and Polish versions, so search engines can match the right language.
    const known = new Set(pages);
    const alternates = (u) => [`${SITE}/`, `${SITE}/pl/`].map((root) => (u.startsWith(`${SITE}/pl/`) ? u.replace(`${SITE}/pl/`, root) : u.replace(`${SITE}/`, root))).filter((v) => known.has(v));
    const altLinks = (u) => alternates(u).map((v) => `<xhtml:link rel="alternate" hreflang="${v.includes("/pl/") ? "pl" : "en"}" href="${v}"/>`).join("");
    fs.writeFileSync("_site/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${pages.map((u) => `<url><loc>${u}</loc>${altLinks(u)}</url>`).join("\n")}\n</urlset>\n`);
  });

  cfg.addDataExtension("yaml", (text) => yaml.load(text));
  cfg.addPassthroughCopy({ "src/fonts": "fonts", "src/*.{css,js,svg,jpg,png,ico,txt}": ".", "src/logos-strip": "logos-strip" });

  // "2025-08" -> "Aug 2025", "2026" -> "2026"
  cfg.addFilter("when", (d, code) => {
    const s = d instanceof Date ? d.toISOString().slice(0, 10) : String(d);
    const [y, m] = s.split("-");
    return m ? `${(code === "pl" ? MONTHS_PL : MONTHS)[m - 1]} ${y}` : y;
  });
  // Dates of a diary entry: "Jul – Sep 2026", "16 – 18 Dec 2026", "10 Dec 2026" or "Jul 2026".
  cfg.addFilter("span", (d, code) => {
    const names = code === "pl" ? MONTHS_PL : MONTHS;
    const [y, m, day] = String(d.date).split("-");
    if (d.to === "now") return `${code === "pl" ? "od" : "since"} ${y}`;
    if (d.to) {
      const [y2, m2] = String(d.to).split("-");
      if (!m || !m2) return `${y} – ${y2}`;
      return y === y2 ? `${names[m - 1]} – ${names[m2 - 1]} ${y}` : `${names[m - 1]} ${y} – ${names[m2 - 1]} ${y2}`;
    }
    if (d.until) return `${names[m - 1]} – ${names[MONTHS.indexOf(d.until)]} ${y}`;
    if (!m) return y;
    const month = (n) => names[n - 1];
    if (!day) return `${month(m)} ${y}`;
    if (!d.end) return `${+day} ${month(m)} ${y}`;
    const [y2, m2, day2] = String(d.end).split("-");
    if (y !== y2) return `${+day} ${month(m)} ${y} – ${+day2} ${month(m2)} ${y2}`;
    return m === m2 ? `${+day} – ${+day2} ${month(m)} ${y}` : `${+day} ${month(m)} – ${+day2} ${month(m2)} ${y}`;
  });
  cfg.addFilter("ahead", (items) => items.filter(isAhead).sort((a, b) => String(a.date).localeCompare(String(b.date))));
  // The home page map: each place with what happened there, newest first. "next" marks a place still ahead.
  cfg.addGlobalData("maps", () => views);
  const newest = (p) => String(p.events[0]?.date || "");
  const inside = (v, [x, y]) => x > 0 && y > 0 && x < v.width && y < v.height;
  cfg.addFilter("shaded", (v, worked) => worked.map((c) => ({ ...c, path: c.codes && v.draw(c.codes), xy: c.at && v.at(c.at) }))
    .filter((c) => c.path || (c.xy && inside(v, c.xy))));
  cfg.addFilter("onMap", (diary, places) => {
    const unknown = diary.find((d) => d.place && !places[d.place]);
    if (unknown) throw new Error(`The diary uses the place "${unknown.place}", but src/_data/places.yaml does not have it.`);
    return Object.entries(places).map(([id, p]) => {
      const entries = diary.filter((d) => d.place === id);
      const events = [...entries.map((d) => ({ ...d, ...(d.map && { title: d.map, title_pl: d.map_pl }), url: `diary.html#${entryId(d)}` })), ...(p.also || []).map((d) => ({ url: "cv.html", ...d }))]
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
      return { ...p, id, events, next: entries.some(isAhead), dots: views.map((v) => ({ v, view: v.id, xy: v.at(p.at) })).filter((d) => inside(d.v, d.xy)) };
    }).filter((p) => p.also || p.events.length).sort((a, b) => newest(b).localeCompare(newest(a)));
  });
  cfg.addFilter("past", (items) => items.filter((d) => !isAhead(d)));
  // Translates the months inside a written date, such as "Feb 2021 – Jun 2024".
  cfg.addFilter("dates", (s, code) => code !== "pl" ? s : String(s)
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => MONTHS_PL[MONTHS.indexOf(m)])
    .replace("present", "obecnie"));
  // Links inside a text are written as [words](address). "links" turns them into real links, "plain" keeps only the words.
  const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  const safe = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  // A sentence written as **words** is shown large.
  cfg.addFilter("links", (s) => safe(s).replace(LINK, '<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"));
  cfg.addFilter("plain", (s) => String(s ?? "").replace(LINK, "$1"));
  // Takes "title_pl" on Polish pages when it exists, otherwise "title".
  cfg.addFilter("tr", (item, field, code) => item[`${field}_${code}`] ?? item[field]);
  cfg.addFilter("year", (d) => String(d instanceof Date ? d.getUTCFullYear() : d).slice(0, 4));
  cfg.addFilter("me", (authors) => authors.replace("A. Suski", "<b>A. Suski</b>"));
  cfg.addFilter("kinds", (items) => {
    const n = new Map();
    for (const i of items) n.set(i.type, (n.get(i.type) || 0) + 1);
    return [...n].map(([type, count]) => ({ type, count }));
  });
  cfg.addFilter("ofType", (items, type) => items.filter((i) => i.type === type));
  cfg.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date));

  cfg.addFilter("newest", (items) => items.slice(0, LATEST));
  // "Latest" on the home page: the newest publications, diary entries and blog posts together.
  cfg.addCollection("latest", (api) => {
    const load = (f) => yaml.load(fs.readFileSync(`src/_data/${f}.yaml`, "utf8"));
    const items = [
      ...load("diary").filter((d) => !isAhead(d)).map((d) => ({ ...d, date: String(d.date), url: `diary.html#${entryId(d)}` })),
      ...load("publications").map((p) => ({ ...p, date: String(p.date || p.year), text: p.venue, text_pl: p.venue_pl })),
      ...api.getFilteredByGlob("src/blog/*.md").map((b) => ({
        date: b.date.toISOString().slice(0, 7),
        type: b.data.type,
        title: b.data.title,
        text: b.data.where || b.data.summary,
        url: b.data.external || b.url.slice(1),
        local: !b.data.external,
        lang: b.data.lang,
        pair: b.data.pair,
      })),
    ];
    // A visit counts from the month it ended. Items with only a year go last within that year.
    const now = new Date().toISOString().slice(0, 10);
    return items.filter((i) => ends(i) <= now).sort((a, b) => ends(b).localeCompare(ends(a)));
  });

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false, htmlTemplateEngine: "njk" };
}
