"""
One-off migration: pull pages, posts and media from the live WordPress site
(https://spaciousyoga.com) into this repository.

Outputs
  public/images/wp/<yyyy>/<mm>/<file>   original uploads (provenance kept in path)
  src/content/images.json               { "/images/wp/...": { "w": int, "h": int } }
  src/content/posts.json                posts as typed content blocks

Run:  python -I scripts/import-wordpress.py
The post HTML is reduced to a small whitelist (p, h2-h4, lists, links,
emphasis, blockquote, figure) so nothing from the old page builder survives.
"""

from __future__ import annotations

import html
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from html.parser import HTMLParser

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, "public")
CONTENT = os.path.join(ROOT, "src", "content")
SITE = "https://spaciousyoga.com"
UA = {"User-Agent": "Mozilla/5.0 (spaciousyoga.com content migration)"}

# Images referenced by page layouts (pages are rebuilt by hand in TSX, so we
# only need their assets). Everything in post bodies is collected below.
PAGE_IMAGES = [
    "2015/02/home-3.jpg",
    "2020/05/spaciousyoga-logo-04@2.png",
    "2020/05/spaciousyoga-favicon.png",
    "2020/03/yogashala.jpg",
    "2020/03/iain-1.jpg",
    "2020/03/iain-b.jpg",
    "2020/03/special-courses.jpg",
    "2020/03/special-courses-group.jpg",
    "2020/03/iain-with-students-2.jpg",
    "2020/03/pranayama.jpg",
    "2020/03/ashtanga-pranayama-courses.jpg",
    "2020/03/shala-1.jpg",
    "2020/03/shala-2.jpg",
    "2020/03/shala-Tania-catching.jpg",
    "2025/03/Gayatri-map-cropped.jpg",
    "2020/03/iain-with-rolf-naujokat.jpg",
    "2020/03/bali-spirits.jpg",
    "2020/03/bali-spirits-2.jpg",
    "2020/03/mysore-style-in-goa.jpg",
    "2020/03/hanumanasana-1.jpg",
    "2020/03/Marichyasana-A.jpg",
    "2020/03/Yukon_Mountainscape.jpg",
    "2020/03/yoga-with-rolf-naujokat.jpg",
    "2020/03/spacious-yoga-shala-teaching.jpg",
    "2020/03/level-2-authorization.jpg",
    "2020/03/Upward-Dog.jpg",
    "2020/03/Mayurasana.jpg",
    "2020/03/Natarajasana.jpg",
    "2020/03/Koundinyasana.jpg",
    "2020/03/Padmasana-inhlae.jpg",
    "2020/03/Tittibhasana.jpg",
    "2020/03/Yukon_Valley.jpg",
    "2020/03/Kapilasana.jpg",
    "2020/05/Allen-Kukkutasana-b.jpg",
] + [
    f"2020/05/{n}.jpg"
    for n in (
        "Eka-Pada-Viparita-Dandasana Yukon_Mountainscape_7 Eka-Pada-Koundinyasana-Behind "
        "Yukon_Mountainscape_3 Kapilasana-Indoor Yukon_Mountainscape_1 Koundinyasana-Front "
        "Yukon_River_1 Marichyasana-A Tombstonevalley Mulabandhasana-Indoor nature_uluwatu_bali_ "
        "Padangusthasana Prasarita-Padottanasana-D Pungu-Kukutasana Yukon_Valley "
        "Yukon_Wild_Blueberries Purna-Matsyendrasana Rajakapotasana Samuel-glacier-1 Sayanasana "
        "Yukon_Wild_Mushroom Yukon_Mountainscape_6 Urdhva-Mukha-Svanasana-Indoor Yukon_Emerald_Lake "
        "Vashisthasana Yukon_Snowscape_1 Yukon_Mountainscape_2 Viranchyasana Yukon_Mountainscape_4 shroom"
    ).split()
]

dimensions: dict[str, dict[str, int]] = {}


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def upload_rel(url: str) -> str | None:
    m = re.search(r"/wp-content/uploads/(.+)$", urllib.parse.urlparse(url).path)
    return urllib.parse.unquote(m.group(1)) if m else None


def download(rel: str) -> str | None:
    """Download an upload (relative to wp-content/uploads) and return its public path."""
    public_path = "/images/wp/" + rel
    dest = os.path.join(PUBLIC, "images", "wp", *rel.split("/"))
    if not os.path.exists(dest):
        try:
            data = fetch(f"{SITE}/wp-content/uploads/{urllib.parse.quote(rel)}")
        except Exception as exc:  # noqa: BLE001 - report and keep going
            print(f"  ! failed {rel}: {exc}", file=sys.stderr)
            return None
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        with open(dest, "wb") as fh:
            fh.write(data)
    with Image.open(dest) as im:
        dimensions[public_path] = {"w": im.width, "h": im.height}
    return public_path


def original_of(rel: str) -> str:
    """WordPress resized variants look like name-300x200.jpg; prefer the original."""
    return re.sub(r"-\d+x\d+(\.\w+)$", r"\1", rel)


def fix_mojibake(text: str) -> str:
    """The database lost some smart quotes/dashes and stores U+FFFD instead."""
    text = re.sub(r"(?<=\w)�(?=\w)", "’", text)  # Iain's
    text = re.sub(r"(?<=\s)�(?=\s)", "–", text)  # spaced dash
    text = re.sub(r"(^|(?<=[\s(\[]))�", "“", text)  # opening quote
    text = re.sub(r"�", "”", text)  # remaining: closing quote
    return text


def internal_href(href: str) -> str:
    href = href.strip()
    parsed = urllib.parse.urlparse(href)
    if parsed.netloc in ("spaciousyoga.com", "www.spaciousyoga.com"):
        path = parsed.path.rstrip("/") or "/"
        if path in ("/contact-2", "/contact-iain-grysak"):
            path = "/contact"
        return path + (f"#{parsed.fragment}" if parsed.fragment else "")
    return href


BLOCK = {"p", "h2", "h3", "h4", "ul", "ol", "blockquote", "figure"}
INLINE = {"a", "em", "strong", "sup", "br", "li", "figcaption"}
RENAME = {"i": "em", "b": "strong", "h1": "h2", "h5": "h4", "h6": "h4"}


class Cleaner(HTMLParser):
    """Turns page-builder HTML into a list of typed blocks."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.blocks: list[dict] = []
        self.buf: list[str] = []
        self.stack: list[str] = []  # open whitelisted tags
        self.div_kinds: list[str] = []  # 'caption' | 'other'
        self.in_caption_text = False
        self.pending_figure: dict | None = None
        self.skip_depth = 0  # inside <script>/<style>
        self.anchor_skipped: list[bool] = []

    # -- helpers -------------------------------------------------------
    def flush(self) -> None:
        while self.stack:
            self.buf.append(f"</{self.stack.pop()}>")
        chunk = "".join(self.buf).strip()
        self.buf = []
        chunk = re.sub(r"<p>(\s|&nbsp;|<br>)*</p>", "", chunk)
        if re.sub(r"<[^>]+>|\s", "", chunk):
            if self.blocks and self.blocks[-1]["type"] == "html":
                self.blocks[-1]["html"] += "\n" + chunk
            else:
                self.blocks.append({"type": "html", "html": chunk})

    def close_paragraph(self) -> None:
        if "p" in self.stack:
            while self.stack:
                t = self.stack.pop()
                self.buf.append(f"</{t}>")
                if t == "p":
                    break

    # -- parser hooks --------------------------------------------------
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style"):
            self.skip_depth += 1
            return
        if self.skip_depth:
            return
        cls = a.get("class") or ""
        if tag == "div":
            self.div_kinds.append("caption" if "wp-caption" in cls else "other")
            return
        if tag == "p" and "wp-caption-text" in cls:
            self.in_caption_text = True
            return
        if tag == "img":
            self.handle_img(a)
            return
        if tag == "iframe":
            src = a.get("src") or a.get("data-src") or ""
            m = re.search(r"youtube(?:-nocookie)?\.com/embed/([\w-]{6,})", src)
            if m:
                self.flush()
                self.blocks.append({"type": "youtube", "id": m.group(1), "title": a.get("title") or ""})
            return
        if self.in_caption_text:
            return
        tag = RENAME.get(tag, tag)
        if tag == "a":
            href = a.get("href") or ""
            skip = (
                not href
                or href.startswith("#")
                or "/wp-content/uploads/" in href
                or "fusion-button" in cls
                and not href
            )
            self.anchor_skipped.append(skip)
            if skip:
                return
            href = html.escape(internal_href(href), quote=True)
            external = href.startswith("http")
            rel = ' rel="noopener noreferrer"' if external else ""
            self.buf.append(f'<a href="{href}"{rel}>')
            self.stack.append("a")
            return
        if tag in BLOCK:
            self.close_paragraph()
            if tag != "p":
                self.flush()
            self.buf.append(f"<{tag}>")
            self.stack.append(tag)
            return
        if tag == "br":
            self.buf.append("<br>")
            return
        if tag in INLINE or tag in ("em", "strong"):
            self.buf.append(f"<{tag}>")
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip_depth = max(0, self.skip_depth - 1)
            return
        if self.skip_depth:
            return
        if tag == "div":
            kind = self.div_kinds.pop() if self.div_kinds else "other"
            if kind == "caption" and self.pending_figure is not None:
                self.blocks.append(self.pending_figure)
                self.pending_figure = None
            return
        if tag == "p" and self.in_caption_text:
            self.in_caption_text = False
            return
        if self.in_caption_text:
            return
        tag = RENAME.get(tag, tag)
        if tag == "a":
            skipped = self.anchor_skipped.pop() if self.anchor_skipped else True
            if skipped:
                return
        if tag in self.stack:
            while self.stack:
                t = self.stack.pop()
                self.buf.append(f"</{t}>")
                if t == tag:
                    break
            if tag in BLOCK and tag != "p":
                self.flush()

    def handle_data(self, data):
        if self.skip_depth:
            return
        if self.in_caption_text and self.pending_figure is not None:
            self.pending_figure["caption"] = (self.pending_figure.get("caption", "") + data).strip()
            return
        if not data.strip() and not self.stack:
            return
        if not self.stack:
            self.buf.append("<p>")
            self.stack.append("p")
        self.buf.append(html.escape(data, quote=False))

    def handle_img(self, a):
        src = a.get("data-orig-src") or a.get("src") or ""
        candidates = [src]
        srcset = a.get("srcset") or ""
        if srcset:
            candidates = [c.strip().split(" ")[0] for c in srcset.split(",") if c.strip()] + candidates
        rel = None
        for c in candidates:
            r = upload_rel(c)
            if r:
                rel = original_of(r)
                break
        if not rel:
            return
        public_path = download(rel) or (download(upload_rel(src)) if upload_rel(src) else None)
        if not public_path:
            return
        self.close_paragraph()
        self.flush()
        alt = fix_mojibake(html.unescape(a.get("alt") or "")).strip()
        figure = {"type": "image", "src": public_path, "alt": alt}
        if self.div_kinds and self.div_kinds[-1] == "caption":
            self.pending_figure = figure
        else:
            self.blocks.append(figure)

    def close(self):
        super().close()
        self.flush()
        if self.pending_figure:
            self.blocks.append(self.pending_figure)


def clean_text(s: str) -> str:
    return fix_mojibake(html.unescape(re.sub(r"<[^>]+>", "", s))).strip()


def main() -> None:
    os.makedirs(CONTENT, exist_ok=True)

    print("Page images…")
    for rel in PAGE_IMAGES:
        download(rel)

    print("Posts…")
    raw = json.loads(fetch(f"{SITE}/wp-json/wp/v2/posts?per_page=100&_embed=wp:featuredmedia,wp:term"))
    posts = []
    for p in raw:
        body = fix_mojibake(p["content"]["rendered"])
        cleaner = Cleaner()
        cleaner.feed(body)
        cleaner.close()

        featured = None
        media = (p.get("_embedded") or {}).get("wp:featuredmedia") or []
        if media and media[0].get("source_url"):
            rel = upload_rel(media[0]["source_url"])
            path = download(rel) if rel else None
            if path:
                featured = {"src": path, "alt": clean_text(media[0].get("alt_text") or "")}

        terms = [t for group in (p.get("_embedded") or {}).get("wp:term") or [] for t in group]
        categories = sorted(
            {t["name"] for t in terms if t.get("taxonomy") == "category" and t["name"] != "Uncategorized"}
        )

        posts.append(
            {
                "slug": p["slug"],
                "title": clean_text(p["title"]["rendered"]),
                "date": p["date"],
                "modified": p["modified"],
                "excerpt": clean_text(p["excerpt"]["rendered"]).replace("[…]", "…").replace("[&hellip;]", "…"),
                "categories": categories,
                "featuredImage": featured,
                "blocks": cleaner.blocks,
            }
        )
        print(f"  {p['slug']}: {len(cleaner.blocks)} blocks")

    print("Legal pages…")
    legal = {}
    for slug in ("privacy-policy", "site-notice"):
        page = json.loads(fetch(f"{SITE}/wp-json/wp/v2/pages?slug={slug}"))[0]
        cleaner = Cleaner()
        cleaner.feed(fix_mojibake(page["content"]["rendered"]))
        cleaner.close()
        legal[slug] = {"title": clean_text(page["title"]["rendered"]), "modified": page["modified"], "blocks": cleaner.blocks}
    with open(os.path.join(CONTENT, "legal.json"), "w", encoding="utf-8") as fh:
        json.dump(legal, fh, ensure_ascii=False, indent=1)

    with open(os.path.join(CONTENT, "posts.json"), "w", encoding="utf-8") as fh:
        json.dump(posts, fh, ensure_ascii=False, indent=1)
    with open(os.path.join(CONTENT, "images.json"), "w", encoding="utf-8") as fh:
        json.dump(dict(sorted(dimensions.items())), fh, indent=1)
    print(f"Done: {len(posts)} posts, {len(dimensions)} images")


if __name__ == "__main__":
    main()
