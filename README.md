# Singapore Views · 新加坡看点

A responsive guide to 32 Singapore spots, plus an anime history story with Windy the red lion, including 8 hiking trails (distance, difficulty, how to get there) and 6 playgrounds. It works on desktop and as an H5 page on phones (WeChat / XHS in-app browsers included). No build step: plain HTML, CSS and JS.

**Live:** https://haiyang8625coder.github.io/singapore-views/ (GitHub Pages, redeploys on every push to `main`)

## Kid-voice intros · 听小导游讲

Every spot has a 10–17 second spoken intro in 中文 and English, told by a young child, our little guide (小导游). Open a spot and press **听小导游讲 / Listen to our little guide**; cards with audio show a 🔊 badge.

| What | Where |
|---|---|
| Scripts (both languages) | `data/voice.js`; readable copy in `design/voice-scripts.md` |
| Audio | `audio/zh/<id>.mp3`, `audio/en/<id>.mp3` (64 clips, about 14 MB) |
| Little-guide pictures | `img/guide/face.webp` (Listen button), `img/guide/high-five.webp` (card above the footer) |
| Which spots have audio | `VOICE_READY` at the end of `data/voice.js` |

The voice is a HeyGen instant clone (second version, 2026-12-12) made from a short recording, with the parent's permission. The raw recording stays out of the repo (`design/voice-tests/` and `design/little-guide/` are git-ignored). To change a line: edit `data/voice.js`, make a new clip with the same voice, and replace the mp3.

## Lion City Story · 狮城的故事 (`story/`)

An anime story of Singapore told by **our little guide** (小导游), a cartoon boy. **Windy** (小小), an original red cub lion, was the first guide and is kept as a backup: set `window.GUIDE = "lion"` in `data/guide.js` to bring him back on both pages (pictures, names and wording). The visitor picks English or 中文, then plays 7 chapters from Temasek to today, plus a culture corner. Each chapter has illustrated scenes, typewriter dialogue with the guide's six moods, a 3-question quiz, a chapter stamp and links back to the guide's spots.

**Live:** https://haiyang8625coder.github.io/singapore-views/story/ (open a chapter directly with `#temasek`, `#raffles`, `#people`, `#war`, `#independence`, `#nation` or `#today`)

| What | Where |
|---|---|
| Dialogue, quizzes and sources (中文 + English) | `story/data/story.js`, from the approved script in `design/script.md` |
| Narration | `story/audio/<lang>/<chapter>-<line>.mp3`, lines count from 1 (106 clips, same HeyGen clone as the guide). It skips bracketed words, so change the clip when you change a line |
| Scenes | `story/img/scenes/*.webp`: AI-generated (HeyGen, gpt-image-2.6) for this site |
| Guide cut-outs | `story/img/boy/*.webp` (6 faces, `stand`, `wave`) |
| Windy cut-outs (backup) | `story/img/windy/*.webp`, cut from the character sheets in `design/lion/` |
| Character rules | `design/lion/README.md`: keep him original (not the Merlion, the Lion Head symbol or Singa the Courtesy Lion) |

With sound on (🔊 in the header), the guide reads each line and moves to the next one by himself; the last line waits for a tap before the quiz.

Progress (language, sound, stamps) is saved in the browser's `localStorage`. History facts are checked against the sources listed with each chapter.

## Run it locally

```bash
python3 -m http.server 8642
```

Then open http://127.0.0.1:8642. Add `#<spot-id>` to the URL (for example `#sentosa`) to open one spot directly, which is handy for sharing.

## Links you can share

Every category has its own address, and the link changes when you tap a category:

`/` (all) · `/landmarks/` · `/nature/` · `/culture/` · `/hiking/` · `/family/` · `/playgrounds/`

Add a spot to open it directly: `/playgrounds/#heights-park`. Old links such as `/#sentosa` still work.

The address comes from `path` in `CATEGORIES` (`data/spots.js`). The category folders are copies of `index.html` with their own title and link preview, so **edit only `index.html`, then run `python3 scripts/make_pages.py`**. Run it too after adding a spot or a category. Preview pictures are in `img/share/` (1200×630, `<path>.jpg`, or `home.jpg` when there is none).

## Where the content comes from

| What | Source |
|---|---|
| Intros and tips (中文 + English) | Written for this site in `data/spots.js` |
| Photos | Wikimedia Commons, plus two from Openverse / Flickr (free licences, checked on the source page), downloaded to `images/`. Credits are kept in `data/photos.js` and shown on every photo and on the "Photo credits" page |
| Spot map | Google Maps embed (free, no key) |
| Overview map | Leaflet + OpenStreetMap |
| Xiaohongshu / Google | Search links that open XHS or Google for that spot. We don't copy their posts or photos: they belong to their creators, and XHS forbids scraping |

## Icon

The icon is Windy, the site's original red cub lion (not the Merlion, Singapore's coat of arms or the Lion Head symbol). `design/lion/make-icons.py` (needs Pillow, run from the repo root) makes every size from `design/lion/lion-expressions.png`: `favicon-32.png`, `favicon-96.png` (also the header logo), `apple-touch-icon.png`, `icon-192.png` and `icon-512.png`. When the art changes, raise the `?v=` number in the HTML and manifest so browsers fetch the new one. The earlier "double lions" mark is kept in `design/icon-double-lions.svg`.

## Illustrations

The playground spots use original cartoon drawings of our little guide playing there. Set `art: "images/<id>-art.jpg"` in `data/spots.js`, between the `wiki` line and any `photoFile` line. The card and the top of the details page show the drawing, labelled "Illustration, not a photo"; the real photo, when there is one, stays on the details page with its credit. Never draw from a photo without a free licence. If a drawing is adapted from a free-licence photo, add `artFromPhoto: true` so the page says so.

## Add or change a spot

1. Add an entry to `data/spots.js` (copy an existing one, use a new `id`).
2. Run `python3 scripts/fetch_photos.py` to download its photo and credit. To choose a different photo, set `photoFile: "File:<name on Commons>"` and run it again.
3. Run `python3 scripts/make_pages.py` to refresh the category pages.

## Host it

Any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages. Google Maps, OpenStreetMap and the unpkg CDN are blocked or slow in mainland China, so for visitors there, consider self-hosting Leaflet and swapping the map links for Amap (高德).
