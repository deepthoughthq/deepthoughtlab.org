# deepthoughtlab.org

The website of **Deep Thought Lab**, an independent lab for the practice of asking better questions.

- Live site: https://deepthoughtlab.org
- English only, written for a global audience. A Korean language pack (`src/content/ko.mjs`) is kept for later and is not published; build it with `LANGS=en,ko`.
- Plain static pages. No framework, no cookies, no analytics, no third-party requests.

## Structure

```
src/
  build.mjs            static site generator (Node, no dependencies)
  content/
    en.mjs             English copy
    ko.mjs             Korean language pack (not published yet)
    questions.json     the 42 questions and their dates
  static/              copied to the site as it is
    assets/css         site.css, fonts.css
    assets/js          site.js, engine.js (Question Engine), diary.js (30-Day Diary)
    assets/fonts       Pretendard and Newsreader, self-hosted
    assets/img         logo, favicon, social image
docs/                  the built site (served by GitHub Pages)
serve.mjs              local preview server
tools/publish.mjs      pushes the working tree to GitHub as one commit (no git needed)
```

## Build and preview

Requires Node 18 or later.

```sh
node src/build.mjs      # writes ./docs
node serve.mjs          # http://localhost:4173
```

Options, as environment variables:

| Variable | Use |
| --- | --- |
| `CNAME=deepthoughtlab.org` | writes `docs/CNAME` for the custom domain |
| `PREVIEW=1` | adds `noindex` and a closed `robots.txt`, for preview copies |
| `LANGS=en,ko` | also builds the Korean language pack under `/ko/` |
| `BASE_PATH=/repo-name/` | absolute base for the 404 page when served from a project path |

## Publishing the weekly question

1. Add the card for the new question to `cards` in both `src/content/en.mjs` and `src/content/ko.mjs`, under its number.
2. Run `node src/build.mjs`.
3. Commit and push, or run `GITHUB_TOKEN=… node tools/publish.mjs "Q02"`. The home page, the syllabus and the RSS feed pick the current week from the dates in `questions.json` (Korea Standard Time).

## Editorial rules

- No statistic or quotation without a source that can be traced.
- English is the only published language. Do not mix other languages into English pages.
- Free to read. No ads. No tracking.

## Licences

Text and design © 2026 Deep Thought Lab. All rights reserved.

Fonts are redistributed under the SIL Open Font License 1.1:
[Pretendard](https://github.com/orioncactus/pretendard) and [Newsreader](https://github.com/productiontype/Newsreader).
Licence texts are in `src/static/assets/fonts/`.

Contact: hello@deepthoughtlab.org
