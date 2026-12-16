# Gemma Skills

A collection of free, zero-API-key agent skills tuned for **Gemma 2B** running in the Google AI Edge Gallery app.

## Skills

| Skill | Folder | What it does |
|---|---|---|
| web-tools | `skills/web-tools` | **Recommended all-in-one skill for Gemma 2B.** Handles web search, automatic anonymous search, live weather, webpage scraping, and link extraction from one skill. Triggered by `search`, `browser`, `browse`, `go to internet`, `go online`, `anonymous`, `private`, `open`, `scrape`, `weather`, `latest`, `news`, etc. |
| web-search | `skills/web-search` | Searches the internet (DuckDuckGo, Yahoo, DuckDuckGo Instant, Wikipedia, Hacker News, Open-Meteo weather). Automatically switches to anonymous privacy-only engines when private/anonymous keywords appear. |
| anonymous-search | `skills/anonymous-search` | Privacy-only search using DuckDuckGo and Wikipedia with no cookies and no referrer. Triggered by `anonymous`, `private`, `incognito`, `untraceable`, `tor`. |
| web-scrape | `skills/web-scrape` | Opens any URL and reads clean page text or extracts links. Triggered by URLs or `open`, `visit`, `read this page`, `scrape`, `links`. |

## Fixing "allow-scripts permission is not set"

If Google AI Edge Gallery shows `"allow-scripts permission is not set"`, it means the skill was loaded from `raw.githubusercontent.com` or a `github.com/blob` URL, which GitHub serves as `text/plain` with a restrictive `sandbox` CSP header.

**Fix:** Always load the skill from a **GitHub Pages** static URL (not `raw.githubusercontent.com`):

```text
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/web-tools
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/web-search
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/anonymous-search
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/web-scrape
```

## How to turn on GitHub Pages

1. Push this repository to GitHub (keep `.nojekyll`, `index.html`, and `.github/workflows/pages.yml`).
2. In your repository on GitHub, open **Settings &rarr; Pages**.
3. Under **Build and deployment**, pick **GitHub Actions** (or **Deploy from a branch** with `main` and `/ (root)`).
4. Once deployed, open `<your-pages-url>/skills/web-tools/SKILL.md` in a browser to verify raw markdown appears, then add `<your-pages-url>/skills/web-tools` in Google AI Edge Gallery (**Skills &rarr; + &rarr; Load skill from URL**).
