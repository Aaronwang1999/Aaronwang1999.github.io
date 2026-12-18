# Weizhe (Aaron) Wang: academic website

Claude keeps this site current as the owner's research changes. The owner should not have to edit it by hand.

**Read `CLAUDE.local.md` before any content change.** It holds the owner's private rules on what may be published. It is git-ignored because this repository is public (GitHub Pages); never copy its contents into a tracked file.

## Layout

- `content/profile.toml`: name, position, bio, fields, contact, `updated` month
- `content/research.toml`: every paper (sections `jmp`, `working`, `progress`, `published`), coauthor links, presentations
- `content/resources.toml`: study notes
- `content/agenda.toml`: the Research Agenda page (core question and five sub-questions, epigraphs checked against the original texts, approach paragraph)
- `static/`: `style.css`, favicon, `images/`, `papers/` (served at `/papers/...`)
- `build.py`: standard-library Python generator; writes `_site/`
- `.github/workflows/deploy-pages.yml`: builds and deploys to https://aaronwang1999.github.io on every push to `main`
- `_legacy_vinext/`: the September 2026 React/Vinext version, git-ignored, reference only

## Commands (Windows)

- Build: `py build.py` (use `py`; `python` on this PC is the Microsoft Store stub)
- Preview: launch configuration `site` in `.claude/launch.json`, served at http://localhost:4321
- The build overwrites `_site/` in place. Do not wipe the folder: Dropbox locks files while it syncs.

## Update workflow

1. Read `CLAUDE.local.md`.
2. Compare the site against the newest dated folder in `E:\Dropbox\_CV\` (`cv.tex`), which is the most current source for titles, coauthors, abstracts, fields and presentations. Paper PDFs live in the project folders under `E:\Dropbox\`.
3. List the differences for the owner and apply them only after the owner agrees.
4. Set `updated` in `content/profile.toml` to the current month.
5. Build, preview desktop and mobile, and run the leak check in `CLAUDE.local.md`.
6. Commit and push only when the owner asks.

## Search engines

Never remove the Google and Bing verification tags (`google_site_verification`, `bing_site_verification` in `content/profile.toml`), `static/google38a3cd568dabc092.html`, or `static/BingSiteAuth.xml`. Google Search Console and Bing Webmaster Tools stop treating the site as verified without them.

## Writing rules

- Show an abstract only for the papers that `CLAUDE.local.md` allows; every other paper is title only. Copy abstracts verbatim from the newest paper draft. Do not rewrite them or change numbers.
- Quote an epigraph only after checking it word for word against the original text.
- New English prose goes through the owner's humanizer pass. No em dashes; keep en dashes in numeric ranges.
- Use "Weizhe (Aaron) Wang" in headings and "Weizhe Wang" in metadata.
- Coauthor links go in `[coauthor_urls]`; drop a link if the page is dead or out of date.

## Design rules

Minimal economics job-market style: one narrow column, serif text, one accent color (`--accent`), no decorative numbering, no call-to-action buttons, no external fonts. The only script is the owner's Web-Stat visit counter (`webstat_id` in `content/profile.toml`, rendered in the footer); add no other trackers or JavaScript.
