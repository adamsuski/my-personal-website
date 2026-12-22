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

// The photo gallery of a blog post: the buttons turn one photo at a time and go round at the ends.
for (const g of document.querySelectorAll(".gallery")) {
  const list = g.querySelector("ol");
  const turn = g.querySelector(".turn");
  const [back, forth] = turn.querySelectorAll("button");
  const total = list.children.length;
  const now = () => Math.round(list.scrollLeft / list.clientWidth);
  const go = (n) => {
    const to = (n + total) % total;
    const calm = matchMedia("(prefers-reduced-motion:reduce)").matches || Math.abs(to - now()) > 1;
    list.scrollTo({ left: to * list.clientWidth, behavior: calm ? "instant" : "smooth" });
  };
  turn.hidden = total < 2;
  back.addEventListener("click", () => go(now() - 1));
  forth.addEventListener("click", () => go(now() + 1));
  list.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) { e.preventDefault(); go(now() + step); }
  });
  list.addEventListener("scroll", () => { turn.querySelector("span").textContent = `${now() + 1} / ${total}`; }, { passive: true });
}

// The home page map: pointing at a dot or a shaded country shows a pop-up, a click opens it as a window below the map.
const map = document.querySelector(".map");
if (map) {
  const views = map.querySelector(".views");
  const pop = map.querySelector(".pop");
  const win = map.querySelector(".window");
  const marks = [...map.querySelectorAll("[data-place]")];
  const dots = marks.filter((x) => x.classList.contains("dot"));
  let opened;
  const middle = (x) => {
    const b = (x.classList.contains("dot") ? x.lastElementChild : x).getBoundingClientRect();
    return [b.x + b.width / 2, b.y + b.height / 2];
  };
  // Dots can sit close together, so the nearest one within reach wins. Otherwise it is the country under the pointer.
  const pick = (e, reach) => {
    const svg = e.target.closest(".views > svg");
    if (!svg) return;
    let best, far = e.target.closest(".worked") ? Math.min(reach, 12) : reach;
    for (const d of dots) {
      if (d.ownerSVGElement !== svg) continue;
      const [x, y] = middle(d);
      const gap = Math.hypot(x - e.clientX, y - e.clientY);
      if (gap < far) [best, far] = [d, gap];
    }
    if (best) return best;
    // Small countries are hard to hit, above all with a finger, so look a little around the pointer too.
    for (const r of [0, 2, 4, reach / 3, reach * 0.7]) {
      for (let a = 0; a < 8; a++) {
        const c = document.elementFromPoint(e.clientX + r * Math.cos(a * Math.PI / 4), e.clientY + r * Math.sin(a * Math.PI / 4))?.closest(".worked");
        if (c) return c;
      }
    }
  };
  const mark = (name, id) => {
    for (const x of marks) x.classList.toggle(name, x.dataset.place === id);
  };
  const hidePop = () => { pop.hidden = true; mark("hover"); };
  const showPop = (x, [cx, cy]) => {
    mark("hover", x.dataset.place);
    if (x.dataset.place === opened) { pop.hidden = true; return; }
    pop.innerHTML = map.querySelector(`#place-${x.dataset.place}`).innerHTML;
    pop.hidden = false;
    const box = views.getBoundingClientRect();
    const left = Math.max(0, Math.min(cx - box.x - pop.offsetWidth / 2, box.width - pop.offsetWidth));
    const above = cy - box.y - pop.offsetHeight - 14;
    pop.style.left = `${left}px`;
    pop.style.top = `${cy - pop.offsetHeight - 14 > 0 ? above : cy - box.y + 18}px`;
  };
  const open = (id) => {
    opened = id;
    hidePop();
    mark("on", id);
    win.hidden = !id;
    for (const x of win.querySelectorAll(".place")) x.hidden = x.id !== `place-${id}`;
    if (id) win.scrollIntoView({ block: "nearest" });
  };
  views.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const x = pick(e, 14);
    views.style.cursor = x ? "pointer" : "";
    if (x) showPop(x, x.classList.contains("dot") ? middle(x) : [e.clientX, e.clientY]);
    else hidePop();
  });
  views.addEventListener("pointerleave", hidePop);
  views.addEventListener("click", (e) => {
    const x = pick(e, e.pointerType === "touch" ? 24 : 14);
    if (x) open(x.dataset.place);
  });
  views.addEventListener("focusin", (e) => {
    if (e.target.matches("[data-place]:focus-visible")) showPop(e.target, middle(e.target));
  });
  views.addEventListener("focusout", hidePop);
  views.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hidePop();
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    open(e.target.dataset.place);
  });
  win.querySelector("button").addEventListener("click", () => {
    const back = marks.find((x) => x.dataset.place === opened && x.tabIndex === 0);
    open();
    back?.focus({ preventScroll: true });
    hidePop();
  });
}
