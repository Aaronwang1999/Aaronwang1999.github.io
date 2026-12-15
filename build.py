#!/usr/bin/env python3
"""Build the website into _site/ from content/*.toml and static/.

Usage:  python build.py        (Python 3.11 or newer, standard library only)
Preview: python -m http.server 4321 --directory _site
"""

from __future__ import annotations

import hashlib
import html
import json
import re
import shutil
import tomllib
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CONTENT = ROOT / "content"
STATIC = ROOT / "static"
OUT = ROOT / "_site"

SECTIONS = [
    ("jmp", "Job Market Papers"),
    ("working", "Working Papers"),
    ("progress", "Work in Progress"),
    ("published", "Pre-Doctoral Publications (in Chinese)"),
]
SECTION_IDS = {key for key, _ in SECTIONS}

NAV = [("/research/", "Research"), ("/agenda/", "Agenda"), ("/resources/", "Resources")]
PAGES = ("/", "/research/", "/agenda/", "/resources/")


def load(name: str) -> dict:
    return tomllib.loads((CONTENT / f"{name}.toml").read_text(encoding="utf-8"))


def esc(text: str) -> str:
    return html.escape(text, quote=True)


def squash(text: str) -> str:
    """Collapse whitespace so TOML line breaks do not leak into the HTML."""
    return " ".join(text.split())


def paragraphs(text: str) -> str:
    parts = [squash(p) for p in text.strip().split("\n\n") if p.strip()]
    return "".join(f"<p>{esc(p)}</p>" for p in parts)


def emph(text: str) -> str:
    """Escape text, then set *word* in italics."""
    return re.sub(r"\*([^*]+)\*", r"<em>\1</em>", esc(squash(text)))


def join_names(names: list[str]) -> str:
    if len(names) <= 1:
        return "".join(names)
    if len(names) == 2:
        return f"{names[0]} and {names[1]}"
    return ", ".join(names[:-1]) + f", and {names[-1]}"


def slugify(title: str) -> str:
    keep = [c.lower() if c.isalnum() else "-" for c in title]
    return "-".join(filter(None, "".join(keep).split("-")))[:60]


# --------------------------------------------------------------------- pieces


def paper_html(paper: dict, urls: dict[str, str]) -> str:
    title = esc(paper["title"])
    if paper.get("pdf"):
        title = f'<a href="{esc(paper["pdf"])}">{title}</a>'
    parts = [f'<article class="paper" id="{slugify(paper["title"])}">',
             f'<h3 class="paper-title">{title}</h3>']

    coauthors = paper.get("coauthors", [])
    if coauthors:
        linked = [f'<a href="{esc(urls[n])}">{esc(n)}</a>' if n in urls else esc(n)
                  for n in coauthors]
        parts.append(f'<p class="paper-by">with {join_names(linked)}</p>')

    if paper.get("journal"):
        journal = f'<em>{esc(paper["journal"])}</em>'
        if paper.get("journal_cn"):
            journal += f' <span lang="zh-Hans">({esc(paper["journal_cn"])})</span>'
        if paper.get("citation"):
            journal += f', {esc(paper["citation"])}'
        parts.append(f'<p class="paper-pub">{journal}</p>')

    if paper.get("notes"):
        items = "".join(f"<li>{esc(n)}</li>" for n in paper["notes"])
        parts.append(f'<ul class="paper-notes">{items}</ul>')

    meta = []
    if paper.get("pdf"):
        meta.append(f'<a href="{esc(paper["pdf"])}">Paper (PDF)</a>')
        if paper.get("version"):
            meta.append(f'<span>Latest version: {esc(paper["version"])}</span>')
    if paper.get("status"):
        meta.append(f'<span>{esc(paper["status"])}</span>')
    if meta:
        parts.append(f'<p class="paper-meta">{"".join(meta)}</p>')

    if paper.get("abstract"):
        parts.append(f'<details><summary>Abstract</summary>{paragraphs(paper["abstract"])}</details>')

    parts.append("</article>")
    return "".join(parts)


def section_html(key: str, label: str, papers: list[dict], urls: dict[str, str]) -> str:
    chosen = [p for p in papers if p["section"] == key]
    if not chosen:
        return ""
    body = "".join(paper_html(p, urls) for p in chosen)
    return (f'<section class="block" id="{key}" aria-labelledby="{key}-h">'
            f'<h2 id="{key}-h">{esc(label)}</h2><div class="papers">{body}</div></section>')


# ----------------------------------------------------------------- page frame


def webstat(profile: dict) -> str:
    """Owner's Web-Stat counter (code v7.0 as supplied by Web-Stat)."""
    wid = profile.get("webstat_id")
    if not wid:
        return ""
    wid = int(wid)
    return f"""<div class="counter">
<!-- begin code v 7.0 -->
<span id="wts{wid}"></span>
<script>var wts=document.createElement('script');wts.async=true;
wts.src='https://app.ardalio.com/wts7.js';document.head.appendChild(wts);
wts.onload = function(){{ wtsl7({wid},5); }};
</script><noscript><img src="https://app.ardalio.com/7/5/{wid}.png" alt=""></noscript>
<!-- end code v 7.0 -->
</div>
"""


def page(*, path: str, title: str, description: str, body: str, profile: dict,
         css_version: str, extra_head: str = "") -> str:
    site = profile["site_url"].rstrip("/")
    verify = ""
    if profile.get("google_site_verification"):
        verify += f'<meta name="google-site-verification" content="{esc(profile["google_site_verification"])}">\n'
    if profile.get("bing_site_verification"):
        verify += f'<meta name="msvalidate.01" content="{esc(profile["bing_site_verification"])}">\n'
    current = ' aria-current="page"'
    nav = "".join(
        f'<a href="{href}"{current if href == path else ""}>{label}</a>'
        for href, label in NAV
    )
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(description)}">
<meta name="author" content="{esc(profile['short_name'])}">
<link rel="canonical" href="{site}{path}">
<meta property="og:type" content="profile">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(description)}">
<meta property="og:url" content="{site}{path}">
<meta property="og:image" content="{site}{profile['photo']}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css?v={css_version}">
{verify}{extra_head}</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="wrap">
<a class="brand" href="/">{esc(profile['short_name'])}</a>
<nav class="nav" aria-label="Main">{nav}</nav>
</div></header>
<main id="main" class="wrap">
{body}
</main>
<footer class="site-footer"><div class="wrap">
<p>{esc(profile['name'])} · <a href="{esc(profile['department_url'])}">{esc(profile['department'])}</a></p>
<p><a href="mailto:{esc(profile['email'])}">Email</a> · <a href="{esc(profile['github'])}">GitHub</a> · Updated {esc(profile['updated'])}</p>
{webstat(profile)}</div></footer>
</body>
</html>
"""


# ---------------------------------------------------------------------- pages


def home(profile: dict, research: dict) -> str:
    urls = research.get("coauthor_urls", {})
    office = ", ".join(profile["office"])
    fields = "; ".join(profile["fields_primary"])
    secondary = "; ".join(profile["fields_secondary"])
    jmp = section_html("jmp", "Job Market Papers", research["paper"], urls)
    return f"""<section class="intro">
<div class="intro-text">
<h1>{esc(profile['name'])}</h1>
<p class="role">{esc(profile['position'])} · <a href="{esc(profile['department_url'])}">{esc(profile['institution'])}</a></p>
<div class="bio">{paragraphs(profile['bio'])}</div>
<dl class="facts">
<div><dt>Fields</dt><dd>{esc(fields)}<span class="secondary">Secondary: {esc(secondary)}</span></dd></div>
<div><dt>Email</dt><dd><a href="mailto:{esc(profile['email'])}">{esc(profile['email'])}</a></dd></div>
<div><dt>Office</dt><dd>{esc(office)}</dd></div>
</dl>
</div>
<figure class="portrait"><img src="{esc(profile['photo'])}" alt="Portrait of {esc(profile['short_name'])}" width="520" height="650"></figure>
</section>
{jmp}
<p class="more"><a href="/research/">All research and publications →</a></p>"""


def research_page(research: dict) -> str:
    urls = research.get("coauthor_urls", {})
    sections = "".join(section_html(k, label, research["paper"], urls) for k, label in SECTIONS)
    rows = "".join(
        f'<div><dt>{esc(p["period"])}</dt><dd>{esc("; ".join(p["venues"]))}</dd></div>'
        for p in research.get("presentations", [])
    )
    talks = (f'<section class="block" id="presentations" aria-labelledby="presentations-h">'
             f'<h2 id="presentations-h">Presentations</h2><dl class="presentations">{rows}</dl></section>'
             if rows else "")
    return f'<header class="page-head"><h1>Research</h1></header>{sections}{talks}'


def agenda_page(agenda: dict) -> str:
    themes = []
    for theme in agenda["theme"]:
        tid = slugify(theme["title"])
        papers = ""
        if theme.get("papers"):
            links = "".join(f'<li><a href="/research/#{slugify(t)}">{esc(t)}</a></li>' for t in theme["papers"])
            papers = f'<div class="theme-papers"><span>Papers</span><ul>{links}</ul></div>'
        themes.append(
            f'<section class="theme" id="{tid}" aria-labelledby="{tid}-h">'
            f'<h2 id="{tid}-h">{esc(theme["title"])}</h2>'
            f'<figure class="epigraph"><blockquote><p>“{emph(theme["quote"])}”</p></blockquote>'
            f'<figcaption>{esc(theme["author"])}, <cite>{esc(theme["source"])}</cite> ({esc(theme["year"])})</figcaption></figure>'
            f'<p class="theme-question">{esc(squash(theme["question"]))}</p>{papers}</section>'
        )
    approach = agenda["approach"]
    core = (f'<section class="core" aria-labelledby="core-h"><h2 id="core-h">Core question</h2>'
            f'<p class="core-question">{esc(squash(agenda["core_question"]))}</p>'
            f'{paragraphs(agenda["intro"])}</section>')
    return (f'<header class="page-head"><h1>Research Agenda</h1></header>{core}'
            f'<div class="themes">{"".join(themes)}</div>'
            f'<section class="block approach" id="approach" aria-labelledby="approach-h">'
            f'<h2 id="approach-h">{esc(approach["title"])}</h2>{paragraphs(approach["text"])}</section>')


def resources_page(resources: dict) -> str:
    items = []
    for note in resources["note"]:
        related = ""
        if note.get("related_url"):
            related = f' <a class="related" href="{esc(note["related_url"])}">{esc(note.get("related_label", "Related"))}</a>'
        items.append(
            f'<article class="note"><h3 class="paper-title"><a href="{esc(note["url"])}">{esc(note["title"])}</a></h3>'
            f'<p class="note-desc">{esc(note["description"])}{related}</p></article>'
        )
    return (f'<header class="page-head"><h1>Resources</h1><p>{esc(resources["intro"])}</p></header>'
            f'<section class="block" aria-labelledby="notes-h"><h2 id="notes-h">Notes</h2>'
            f'<div class="papers">{"".join(items)}</div></section>')


def not_found() -> str:
    return ('<header class="page-head"><h1>Page not found</h1>'
            '<p>The page you asked for does not exist. Try the <a href="/">home page</a> '
            'or the <a href="/research/">research page</a>.</p></header>')


def person_schema(profile: dict) -> str:
    site = profile["site_url"].rstrip("/")
    data = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": profile["short_name"],
        "alternateName": "Aaron Wang",
        "url": site + "/",
        "image": site + profile["photo"],
        "jobTitle": profile["position"],
        "email": "mailto:" + profile["email"],
        "affiliation": {"@type": "CollegeOrUniversity", "name": profile["institution"],
                        "url": "https://www.cornell.edu/"},
        "knowsAbout": profile["fields_primary"] + profile["fields_secondary"],
        "sameAs": [profile["github"], "https://weizhewang.weebly.com/"],
    }
    text = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
    return f'<script type="application/ld+json">{text}</script>\n'


# ---------------------------------------------------------------------- build


def check(research: dict, agenda: dict) -> None:
    titles = {p["title"] for p in research["paper"]}
    for theme in agenda["theme"]:
        for t in theme.get("papers", []):
            if t not in titles:
                raise SystemExit(f"Agenda theme {theme['title']!r} lists unknown paper {t!r}")
    for p in research["paper"]:
        if p.get("section") not in SECTION_IDS:
            raise SystemExit(f"Unknown section {p.get('section')!r} for paper {p.get('title')!r}")
        if p.get("pdf") and not (STATIC / p["pdf"].lstrip("/")).is_file():
            raise SystemExit(f"Missing PDF for {p['title']!r}: static{p['pdf']}")


BUILT: set[Path] = set()


def write(rel: str, text: str) -> None:
    target = OUT / rel
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(text, encoding="utf-8", newline="\n")
    BUILT.add(target)


def copy_static() -> None:
    """Copy static/ into _site/ in place. Dropbox can lock files mid-sync, so the
    output folder is never wiped; only files that changed are rewritten."""
    for src in STATIC.rglob("*"):
        if src.is_dir():
            continue
        dst = OUT / src.relative_to(STATIC)
        dst.parent.mkdir(parents=True, exist_ok=True)
        if not dst.exists() or dst.stat().st_size != src.stat().st_size or src.read_bytes() != dst.read_bytes():
            shutil.copy2(src, dst)
        BUILT.add(dst)


def remove_stale() -> None:
    for path in sorted(OUT.rglob("*"), reverse=True):
        try:
            if path.is_file() and path not in BUILT:
                path.unlink()
            elif path.is_dir() and not any(path.iterdir()):
                path.rmdir()
        except OSError as err:
            print(f"Could not remove stale {path.relative_to(ROOT)}: {err}")


def main() -> None:
    profile, research, resources = load("profile"), load("research"), load("resources")
    agenda = load("agenda")
    check(research, agenda)

    copy_static()
    css_version = hashlib.sha256((STATIC / "style.css").read_bytes()).hexdigest()[:10]

    name = profile["short_name"]
    common = {"profile": profile, "css_version": css_version}
    write("index.html", page(
        path="/", title=f"{profile['name']} · Economics, Cornell University",
        description=profile["description"], body=home(profile, research),
        extra_head=person_schema(profile), **common))
    write("research/index.html", page(
        path="/research/", title=f"Research · {name}",
        description=f"Job market papers, working papers, work in progress, and publications by {name}.",
        body=research_page(research), **common))
    write("agenda/index.html", page(
        path="/agenda/", title=f"Research Agenda · {name}",
        description=f"The questions behind the research of {name}: firms, markets, production structure, growth, and institutions.",
        body=agenda_page(agenda), **common))
    write("resources/index.html", page(
        path="/resources/", title=f"Resources · {name}",
        description=f"Study notes on macroeconomics and empirical methods by {name}.",
        body=resources_page(resources), **common))
    write("404.html", page(
        path="/404.html", title=f"Page not found · {name}",
        description=profile["description"], body=not_found(), **common))

    site = profile["site_url"].rstrip("/")
    today = date.today().isoformat()
    urls = "".join(f"<url><loc>{site}{p}</loc><lastmod>{today}</lastmod></url>"
                   for p in PAGES)
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n'
          f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>\n')
    write("robots.txt", f"User-agent: *\nAllow: /\n\nSitemap: {site}/sitemap.xml\n")
    write(".nojekyll", "")
    remove_stale()
    print(f"Built {OUT.relative_to(ROOT)}/ ({sum(1 for _ in OUT.rglob('*.html'))} pages)")


if __name__ == "__main__":
    main()
