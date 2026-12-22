// Filter buttons on the publications, projects and diary pages.
// A year shows once, beside the first visible item from that year.
const showYears = () => {
  let last;
  for (const y of document.querySelectorAll("main li:not([hidden]) > .year")) {
    y.classList.toggle("repeat", y.textContent === last);
    last = y.textContent;
  }
};
showYears();

const bar = document.querySelector(".filters");
if (bar) {
  const items = document.querySelectorAll("main li[data-type]");
  bar.hidden = false;
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    for (const x of bar.children) x.setAttribute("aria-pressed", x === b);
    for (const i of items) i.hidden = b.dataset.type !== "" && i.dataset.type !== b.dataset.type;
    showYears();
  });
}

// Diary entries open in a large window. Each has its own address, such as diary.html#2026-07-santiago-chile
const openEntry = (id) => {
  const d = id && document.getElementById(id);
  if (d instanceof HTMLDialogElement && !d.open) d.showModal();
};
for (const row of document.querySelectorAll(".opens")) {
  const d = row.querySelector("dialog");
  row.addEventListener("click", (e) => {
    if (!d.open && !d.contains(e.target)) openEntry(d.id);
  });
  // A click outside the window closes it.
  d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  d.addEventListener("close", () => {
    if (location.hash === `#${d.id}`) history.replaceState(null, "", location.pathname + location.search);
  });
}
const fromHash = () => openEntry(location.hash.slice(1));
addEventListener("hashchange", fromHash);
fromHash();

// The home page map: a click on a dot or a name shows what happened there.
const map = document.querySelector(".map");
if (map) {
  const show = (id) => {
    for (const x of map.querySelectorAll(".dot")) x.classList.toggle("on", x.dataset.place === id);
    for (const x of map.querySelectorAll(".names button")) x.setAttribute("aria-pressed", x.dataset.place === id);
    for (const x of map.querySelectorAll(".place")) x.hidden = x.id !== `place-${id}`;
  };
  map.addEventListener("click", (e) => {
    const x = e.target.closest("[data-place]");
    if (x) show(x.dataset.place);
  });
  show(map.querySelector(".names button").dataset.place);
}
