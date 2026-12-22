export default {
  layout: "post.njk",
  type: "Post",
  permalink: (d) => `blog/${d.page.fileSlug}.html`,
};
