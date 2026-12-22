// Works out the language of each page and how to reach the site root from it.
const code = (d) => d.L?.code || d.lang || "en";
export default {
  code,
  // Path to shared files such as style.css
  root: (d) => (d.L ? (d.L.code === "en" ? "" : "../") : "../"),
  // Path to the other pages in the same language
  here: (d) => (d.L ? "" : code(d) === "en" ? "../" : "../pl/"),
  // The same page in the other language. A blog post leads to its translation ("pair"), or else to the other blog list.
  other: (d) => {
    if (d.pair) return `${d.pair}.html`;
    const file = d.file || "blog.html";
    if (d.L) return d.L.code === "en" ? `pl/${file}` : `../${file}`;
    return code(d) === "en" ? `../pl/${file}` : `../${file}`;
  },
};
