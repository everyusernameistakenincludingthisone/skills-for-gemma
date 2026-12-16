# Omni Web — Gemma Agent Skill

A free, zero-API-key all-in-one internet skill for Gemma models in the **Google AI Edge Gallery** app.

## Features

| Capability | Trigger Examples |
|---|---|
| **Web Search** | `"search for latest linux kernel"`, `"go online and check..."`, `"browse..."` |
| **Anonymous Search** | `"search anonymously for privacy browsers"`, `"private search..."`, `"incognito..."` |
| **Webpage Scraper** | `"open https://example.com"`, `"read and summarize this page"` |
| **Link Extractor** | `"get links from https://news.ycombinator.com"` |
| **Wayback Archive** | `"check wayback archive for https://example.com"` |
| **Live Weather** | `"weather in Tokyo"`, `"forecast for London"` |
| **Crypto Prices** | `"bitcoin and ethereum price"` |
| **Currency Converter** | `"100 USD to EUR"` |
| **Dictionary** | `"define ephemeral"`, `"synonyms for resilient"` |
| **DNS Lookup** | `"dns records for example.com"`, `"mx record for github.com"` |
| **Country Info** | `"capital and population of Japan"` |
| **GitHub & npm** | `"github repos for gemma"`, `"npm package express"` |
| **StackOverflow** | `"stackoverflow error in javascript fetch"` |
| **Academic Papers & Books** | `"research paper on transformers"`, `"book Dune"` |

## Install in Google AI Edge Gallery

1. Open **Google AI Edge Gallery** and select **Agent Skills** with your Gemma model.
2. Tap **Skills → + → Load skill from URL**.
3. Paste the skill folder URL:

```text
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/omni-web
```

4. Switch the skill on and prompt normally—no API keys or accounts required.

## Repository Layout

```text
.nojekyll
index.html
README.md
skills/
  omni-web/
    SKILL.md
    scripts/
      index.html
```
