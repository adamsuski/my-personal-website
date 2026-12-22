# Personal website

Built with [Eleventy](https://www.11ty.dev/). Text lives in simple files, so you can edit the site without touching the design.

| To change | Edit |
| --- | --- |
| Expertise | `src/_data/expertise.yaml` |
| Track record on the home page | `src/_data/record.yaml` |
| CV | `src/_data/cv.yaml` (publications come from their own file) |
| Publications, projects | `src/_data/publications.yaml`, `src/_data/projects.yaml` |
| About me | `src/_data/aboutme.yaml` |
| Diary (talks, visits, awards, events) | `src/_data/diary.yaml` |
| Blog posts and notes | add a `.md` file in `src/blog/` |
| Look | `src/style.css` |

## Links inside a text

In the diary, projects, track record, About page and CV points, write a link as `[words](https://address)`. A link to a page of this site is just its name, such as `projects.html#flexsus`.

## Two languages

English pages are at the top level and Polish pages are in `pl/`. Fixed words are in `src/_data/ui.yaml`. In the other data files, add `title_pl` or `text_pl` next to `title` or `text`; without them the Polish page shows the English text. The Polish CV is `src/_data/cv_pl.yaml`. A blog post appears in both lists; add `lang: pl` to a post written in Polish.

## Latest on the home page

You never edit this list. Each build picks the six newest items from publications, the diary and the blog. Give new publications and diary entries a `date` such as `"2026-12"` so they sort correctly. Future publications stay hidden until their date.

## Upcoming

Add a diary entry with a future date, such as `date: "2027-03-10"` and, for several days, `end: "2027-03-12"`. It appears under “Upcoming” on the home page and in the diary. Once it is over, the nightly build moves it to the diary’s past entries and to “Latest”. The section is hidden when nothing is planned. GitHub pauses nightly builds after 60 days without changes to the repository; any new change, or the Enable button under Actions, restarts them.

## The map

The home page map fills itself from the diary: add `place: vienna` to an entry. Place names, pop-up titles (`about:`) and coordinates are in `src/_data/places.yaml`. A ring marks places still ahead, a full dot the rest. To show other words on the map than the title, add `map:` and `map_pl:`. Shaded countries are the ones listed in `src/_data/worked.yaml`.

## Photos in the diary

1. Put JPG, PNG or WebP files in `src/photos/`.
2. In `src/_data/diary.yaml`, add `photos` to the entry:
   `photos: [{file: "talk.jpg", caption: "My talk", caption_pl: "Moje wystąpienie"}]`

3. Run `npm run clean-photos` before you commit. This repository is public, and photos straight from a phone usually contain the GPS location where they were taken. The script removes it.

The build then resizes each photo for the web.

## A new blog note

Create `src/blog/my-note.md`:

```
---
title: My note
date: 2026-12-22
type: Note
summary: One line shown in the list.
---
Write here in Markdown.
```

## Run it

`npm install`, then `npm start` to preview, or `npm run build` to write the site to `_site/`.

Every push to `main` publishes the site through GitHub Actions.

Before launch, delete the `noindex` line in `src/_includes/base.njk` so Google can list the site.

## Colour

The orange is set once, as `--orange` at the top of `src/style.css`. `--accent` is a darker shade for text, so that it stays readable, and `--tint` shades the project countries on the map. The browser tab icon, `src/favicon.svg`, has its own copy of the orange.
