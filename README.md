# Personal website

Built with [Eleventy](https://www.11ty.dev/). Text lives in simple files, so you can edit the site without touching the design.

| To change | Edit |
| --- | --- |
| Expertise | `src/_data/expertise.yaml` |
| CV | `src/_data/cv.yaml` (publications come from their own file) |
| Publications, projects | `src/_data/publications.yaml`, `src/_data/projects.yaml` |
| About me | `src/_data/aboutme.yaml` |
| Diary (talks, visits, awards, events) | `src/_data/diary.yaml` |
| Expertise page | `src/_data/services.yaml` |
| Blog posts and notes | add a `.md` file in `src/blog/` |
| Look | `src/style.css` |

## Links inside a text

In the diary, projects, About page and CV points, write a link as `[words](https://address)`. A link to a page of this site is just its name, such as `projects.html#flexsus`.

## Two languages

English pages are at the top level and Polish pages are in `pl/`. Fixed words are in `src/_data/ui.yaml`. In the other data files, add `title_pl` or `text_pl` next to `title` or `text`; without them the Polish page shows the English text. The Polish CV is `src/_data/cv_pl.yaml`. A blog post appears in both lists; add `lang: pl` to a post written in Polish.

## Latest on the home page

You never edit this list. Each build picks the six newest items from publications, the diary and the blog. Give new publications and diary entries a `date` such as `"2026-12"` so they sort correctly. Future publications stay hidden until their date.

## Upcoming

Add a diary entry with a future date, such as `date: "2027-03-10"` and, for several days, `end: "2027-03-12"`. It appears under “Upcoming” on the home page and in the diary. Once it is over, the nightly build moves it to the diary’s past entries and to “Latest”. The section is hidden when nothing is planned. GitHub pauses nightly builds after 60 days without changes to the repository; any new change, or the Enable button under Actions, restarts them.

## The map

The home page map fills itself from the diary: add `place: vienna` to an entry. Place names, pop-up titles (`about:`) and coordinates are in `src/_data/places.yaml`. A ring marks places still ahead, a full dot the rest. To show other words on the map than the title, add `map:` and `map_pl:`. Shaded countries are the ones listed in `src/_data/worked.yaml`.

## Title pages of papers

When the mouse is over a link to a paper or report, a preview opens. Save a picture of the title page in `src/covers/` and name it in `src/_data/publications.yaml`: `cover: "my-paper.png"`. For a paper, cut the page after the abstract. Without one, the preview is a card with the title, authors and journal. It works on every page that links to the same address.

## Photos in the diary

1. Put JPG, PNG or WebP files in `src/photos/`.
2. In `src/_data/diary.yaml`, add `photos` to the entry:
   `photos: [{file: "talk.jpg", caption: "My talk", caption_pl: "Moje wystąpienie"}]`

3. Run `npm run clean-photos` before you commit. This repository is public, and photos straight from a phone usually contain the GPS location where they were taken. The script removes it.

The build then resizes each photo for the web.

## A new blog post

Write it at [app.pagescms.org](https://app.pagescms.org/github/adamsuski/my-personal-website), a free editor that saves to this repository. Sign in with GitHub, open Blog and add an entry. Saving publishes it in a few minutes. Turn on Draft to keep a post off the site; its text is still visible in this public repository. The form is described in `.pages.yml`.

Photos added there go to `src/photos/blog/`. The site gets a copy without hidden data, but the original stays in this public repository, so remove the location from a phone photo before you add it.

**Photo gallery** in the form shows photos under the text, one at a time. For a post in both languages, write two posts and put the file name of the other one, without the date and `.md`, under **Translation** in each. Then each language lists its own version.

You can also create `src/blog/my-post.md` by hand:

```
---
title: "My post"
date: 2026-12-22
summary: "One line shown in the list."
lang: en
---
Write here in Markdown.
```

## Run it

`npm install`, then `npm start` to preview, or `npm run build` to write the site to `_site/`.

Every push to `main` publishes the site through GitHub Actions.

Google can list the site. The build writes `sitemap.xml`, and `src/robots.txt` points search engines to it. The title and description that Google shows for the home page are `hometitle` and `description` in `src/_data/ui.yaml`. For the About page they are `abouttitle` and `aboutdescription`; without them it uses the menu name and the opening text.

## Colour

The orange is set once, as `--orange` at the top of `src/style.css`. `--accent` is a darker shade for text, so that it stays readable, and `--tint` shades the project countries on the map. The browser tab icon, `src/favicon.svg`, has its own copy of the orange, and `favicon.ico` and `favicon-192.png` are the same dot for Google and older browsers.
