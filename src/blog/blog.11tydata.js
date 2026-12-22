export default {
  layout: "post.njk",
  type: "Note",
  permalink: (d) => `blog/${d.page.fileSlug}.html`,
};
