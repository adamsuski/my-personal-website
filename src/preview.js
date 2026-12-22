// Pointing at a link to a paper or report shows its title page, or a card with its details.
const sheet = document.createElement("div");
sheet.className = "sheet";
sheet.hidden = true;
sheet.setAttribute("aria-hidden", "true");
document.body.append(sheet);

const GAP = 12;
let timer;

const fill = ({ cover, size, paper, authors, venue }) => {
  sheet.classList.toggle("card", !cover);
  // A page cut off after its abstract is wider than a full cover, so that the abstract can be read.
  const [width, height] = (size || "").split("x");
  sheet.classList.toggle("wide", height / width < 1.2);
  if (cover) {
    const img = new Image(width, height);
    img.src = cover;
    img.alt = "";
    sheet.replaceChildren(img);
    return;
  }
  sheet.replaceChildren(...[["soft", venue], ["title", paper], ["soft", authors]].map(([name, text]) => {
    const p = document.createElement("p");
    p.className = name;
    p.textContent = text;
    return p;
  }));
};

// Beside the pointer, or under a link reached with the keyboard, and always inside the window.
const place = (x, y) => {
  const { offsetWidth: w, offsetHeight: h } = sheet;
  const right = x + GAP * 2;
  const left = right + w + GAP <= innerWidth ? right : Math.max(GAP, x - w - GAP * 2);
  sheet.style.left = `${left}px`;
  sheet.style.top = `${Math.max(GAP, Math.min(y - h / 3, innerHeight - h - GAP))}px`;
};

const show = (link, x, y) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    fill(link.dataset);
    sheet.hidden = false;
    place(x, y);
  }, 120);
};
const hide = () => {
  clearTimeout(timer);
  sheet.hidden = true;
};

if (matchMedia("(hover: hover)").matches) {
  for (const link of document.querySelectorAll("[data-cover], [data-paper]")) {
    link.addEventListener("pointerenter", (e) => show(link, e.clientX, e.clientY));
    link.addEventListener("pointerleave", hide);
    link.addEventListener("focus", () => {
      if (!link.matches(":focus-visible")) return;
      const r = link.getBoundingClientRect();
      show(link, r.right, r.top);
    });
    link.addEventListener("blur", hide);
  }
  addEventListener("scroll", hide, { passive: true });
  addEventListener("keydown", (e) => e.key === "Escape" && hide());
}
