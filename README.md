# Gemma Skills — Google AI Edge Gallery

Free, zero-API-key agent skills tuned for **Gemma 2B** (and compatible with Gemma 4B+) in the **Google AI Edge Gallery** app.

## Skills

| Skill | Mode | Folder | Highlights |
|---|---|---|---|
| **omni-web** | Online (Free, No API Key) | `skills/omni-web` | Web search, automatic anonymous search, webpage scraping, link extraction, Wayback archives, live weather, crypto prices, currency conversion, dictionary, DNS lookup, country profiles, GitHub repos, npm packages, StackOverflow Q&A, CrossRef papers, and Open Library books. |
| **second-brain** | 100% Offline | `skills/second-brain` | Self-evolving personal Second Brain with PARA atomic notes, bidirectional wiki-links, goal alignment, 3-layer user correction & rule evolution, ReThinking / ReAct planning cycles, auto-distillation after 100 events, PII-stripped Knowledge Capsules, and an interactive offline Evolution Dashboard. |

## Install in Google AI Edge Gallery

1. Open **Google AI Edge Gallery** and select **Agent Skills** with your Gemma model (works great on **Gemma 2B** and **Gemma 4B**).
2. Tap **Skills → + → Load skill from URL**.
3. Paste the URL for either skill (or add both):

```text
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/omni-web
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/second-brain
```

4. Switch the skills on and prompt naturally—no API keys or accounts required.

## Example Prompts

### Omni Web (`skills/omni-web`)
- `"Search for the latest Linux kernel version"`
- `"Search anonymously for the best privacy browsers"`
- `"Open and summarize https://example.com"`
- `"Weather in Tokyo"` · `"100 USD to EUR"` · `"Define ephemeral"` · `"GitHub repos for Gemma"`

### Second Brain (`skills/second-brain`)
- `"Remember that my main project is building an offline AI assistant due Friday"`
- `"Add goal: ship my Gemma skill pack this week"`
- `"What do I know about my offline AI project?"`
- `"Correction: always give me step-by-step checklists"`
- `"Rethink this: how should I balance speed and memory on mobile?"`
- `"Show dashboard"` · `"Export capsule"`

## Repository Layout

```text
.nojekyll
index.html
README.md
skills/
  omni-web/
    SKILL.md
    scripts/index.html
  second-brain/
    SKILL.md
    scripts/index.html
    assets/webview.html
```
