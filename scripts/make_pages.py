#!/usr/bin/env python3
"""Make one real page per category, so each has an address people can share.

Copies index.html to <path>/index.html for every category in data/spots.js that
has a `path`, with its own title, description and link-preview tags.

Run it after any change to index.html, or to a category or the number of spots:
    python3 scripts/make_pages.py
"""
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://haiyang8625coder.github.io/singapore-views/"
NAME = "新加坡看点 · Singapore Views"

spots = (ROOT / "data/spots.js").read_text()
count = Counter(re.findall(r'\bcat: "(\w+)"', spots))
cats = re.findall(r'(\w+):\s*\{ zh: "([^"]+)", en: "([^"]+)", path: "([^"]+)" \}', spots)
assert cats, "no categories with a path found in data/spots.js"


def put(html, pattern, new):
    html, n = re.subn(pattern, lambda m: new, html, count=1, flags=re.S)
    assert n, f"index.html: not found: {pattern}"
    return html


def page(html, title, desc, path):
    img = f"img/share/{path.strip('/')}.jpg"
    if not path or not (ROOT / img).exists():
        img = "img/share/home.jpg"
    tags = f"""<!-- share:start (scripts/make_pages.py writes this part) -->
  <link rel="canonical" href="{SITE}{path}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="{NAME}">
  <meta property="og:title" content="{title}">
  <meta property="og:description" content="{desc}">
  <meta property="og:url" content="{SITE}{path}">
  <meta property="og:image" content="{SITE}{img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <!-- share:end -->"""
    html = put(html, r"<title>.*?</title>", f"<title>{title}</title>")
    html = put(html, r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">')
    return put(html, r"<!-- share:start.*?share:end -->", tags)


index = ROOT / "index.html"
total = sum(count.values())
home = page(index.read_text(), NAME,
            f"新加坡 {total} 个值得去的地方、徒步路线和游乐场：照片、介绍、小贴士、地图和导航。", "")
index.write_text(home)
for key, zh, en, path in cats:
    n = count[key]
    html = page(home, f"{zh} {en} · 新加坡看点",
                f"新加坡{zh}：{n} 个值得去的地方，有照片、介绍、小贴士和导航。{en} in Singapore: {n} places with photos, tips and directions.", path + "/")
    html = put(html, r'<base href="\./">', '<base href="../">')
    html = html.replace("<!doctype html>", "<!doctype html>\n<!-- Made by scripts/make_pages.py from index.html. Edit index.html, not this file. -->", 1)
    out = ROOT / path / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(html)
    print(f"{path}/  {zh} {en}: {n}")
