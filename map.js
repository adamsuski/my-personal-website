// Draws the home page map: land outlines, plus one dot for each place in places.yaml.
import { createRequire } from "node:module";
import { geoNaturalEarth1, geoConicConformal, geoPath } from "d3-geo";
import { merge } from "topojson-client";

const require = createRequire(import.meta.url);
const land = (scale) => {
  const world = require(`world-atlas/countries-${scale}.json`);
  // Antarctica is left out: it takes a lot of room and has no dots.
  return merge(world, world.objects.countries.geometries.filter((g) => g.id !== "010"));
};
const box = (w, s, e, n) => ({ type: "MultiPoint", coordinates: [[w, s], [w, n], [e, s], [e, n], [(w + e) / 2, s], [(w + e) / 2, n]] });

// Drops islands under about 2 pixels and points closer than 0.8 pixels, which nobody can see but every visitor downloads.
const tidy = (path) => path.split("M").slice(1).map((ring) => {
  const points = ring.replace("Z", "").split("L").map((p) => p.split(",").map(Number));
  const kept = points.filter((p, i, all) => {
    if (i && Math.hypot(p[0] - all.last[0], p[1] - all.last[1]) < 0.8) return false;
    all.last = p;
    return true;
  });
  const size = (n) => Math.max(...points.map((p) => p[n])) - Math.min(...points.map((p) => p[n]));
  return kept.length > 2 && size(0) + size(1) > 3 ? `M${kept.map((p) => p.join(",")).join("L")}Z` : "";
}).join("");

const view = (id, width, height, projection, area, scale) => {
  projection.fitExtent([[0, 0], [width, height]], area).clipExtent([[0, 0], [width, height]]).precision(1);
  return { id, width, height, land: tidy(geoPath(projection).digits(1)(land(scale))), at: ([lat, lon]) => projection([lon, lat]) };
};

export const views = [
  view("world", 720, 380, geoNaturalEarth1(), box(-168, -55, 178, 76), "110m"),
  view("europe", 340, 380, geoConicConformal().rotate([-7, 0]).parallels([45, 62]), box(-9, 45, 23, 65), "50m"),
];
