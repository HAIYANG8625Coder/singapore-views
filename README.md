# Singapore Views · 新加坡看点

A responsive guide to 32 Singapore spots, including 8 hiking trails (distance, difficulty, how to get there) and 6 playgrounds. It works on desktop and as an H5 page on phones (WeChat / XHS in-app browsers included). No build step: plain HTML, CSS and JS.

**Live:** https://haiyang8625coder.github.io/singapore-views/ (GitHub Pages, redeploys on every push to `main`)

## Run it locally

```bash
python3 -m http.server 8642
```

Then open http://127.0.0.1:8642. Add `#<spot-id>` to the URL (for example `#sentosa`) to open one spot directly, which is handy for sharing.

## Where the content comes from

| What | Source |
|---|---|
| Intros and tips (中文 + English) | Written for this site in `data/spots.js` |
| Photos | Wikimedia Commons, plus two from Openverse / Flickr (free licences, checked on the source page), downloaded to `images/`. Credits are kept in `data/photos.js` and shown on every photo and on the "Photo credits" page |
| Spot map | Google Maps embed (free, no key) |
| Overview map | Leaflet + OpenStreetMap |
| Xiaohongshu / Google | Search links that open XHS or Google for that spot. We don't copy their posts or photos: they belong to their creators, and XHS forbids scraping |

## Icon

`icon.svg` is an original "double lions" mark drawn for this site (two stylised lion heads on Singapore red). It is not Singapore's coat of arms or the Lion Head symbol, whose use is restricted. The PNG sizes (`favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) are rendered from it.

## Add or change a spot

1. Add an entry to `data/spots.js` (copy an existing one, use a new `id`).
2. Run `python3 scripts/fetch_photos.py` to download its photo and credit. To choose a different photo, set `photoFile: "File:<name on Commons>"` and run it again.

## Host it

Any static host works: GitHub Pages, Netlify, Vercel or Cloudflare Pages. Google Maps, OpenStreetMap and the unpkg CDN are blocked or slow in mainland China, so for visitors there, consider self-hosting Leaflet and swapping the map links for Amap (高德).
