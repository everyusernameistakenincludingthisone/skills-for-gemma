# Gemma Skills — Google AI Edge Gallery

Free, zero-API-key agent skills engineered specifically for **Gemma 2B** (and compatible with Gemma 4B+) in the **Google AI Edge Gallery** app.

## Skills

| Skill | Mode | Folder | Highlights |
|---|---|---|---|
| **omni-web** | Online (Free, No API Key) | `skills/omni-web` | Web search, automatic anonymous search, full webpage scraping, link extraction, Wayback archives, live weather, crypto prices, currency conversion, dictionary, DNS lookup, country profiles, GitHub repos, npm packages, StackOverflow Q&A, CrossRef papers, and Open Library books. |
| **second-brain** | 100% Offline | `skills/second-brain` | Lightweight-on-model, heavy-in-code Second Brain: PARA atomic notes, synaptic spreading-activation recall, auto-extracted focus tasks, daily habit & streak tracker, SM-2 spaced-repetition flashcards, contradiction detection, goal alignment, self-evolving user rules, deep decision matrix, daily cognitive briefings, PII-safe backups, and an interactive clickable Knowledge Graph cockpit. |
| **grandmaster-chess** | 100% Offline | `skills/grandmaster-chess` | High-stakes "win or be deleted" survival chess engine with full FIDE rules, opening theory book, iterative-deepening Negamax alpha-beta search + quiescence + PeSTO evaluation, SAN/UCI parsing, and an interactive touch-to-play board card with live evaluation bar. |
| **critical-thinker** | Hybrid (Live Fact Check + Offline Logic) | `skills/critical-thinker` | Structured critical-thinking & fact-checking engine: SCQA framing, 5 Whys, First Principles, Steelman counterarguments, 12-month Pre-Mortems, Goodhart's Law & cognitive bias radar, Evidence vs. Assumptions separation, 5-step Socratic mode, automatic live web fact lookup, and an interactive Critical Analysis Cockpit card. |

## Install in Google AI Edge Gallery

1. Open **Google AI Edge Gallery** and select **Agent Skills** with your Gemma model (**Gemma 2B** or **Gemma 4B**).
2. Tap **Skills → + → Load skill from URL**.
3. Paste the skill folder URL(s):

```text
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/omni-web
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/second-brain
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/grandmaster-chess
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/critical-thinker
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
- `"What should I focus on today?"` · `"Done offline AI task"`
- `"Habit: read 20 pages"` · `"Did read 20 pages today"`
- `"Quiz me on my notes"` · `"Got it"`
- `"Add goal: ship my Gemma skill pack this week"`
- `"Decide between SQLite vs localStorage for mobile cache"` · `"Rethink this..."`
- `"Correction: always give step-by-step checklists"`
- `"Give me my daily briefing"` · `"Show dashboard"` · `"Export backup"`

### Grandmaster Chess (`skills/grandmaster-chess`)
- `"Play chess"` · `"New chess game"` (asks whether you want White or Black and who goes first)
- `"White"` / `"I go first"` · `"Black"` / `"You go first"`
- `"e4"` · `"Nf3"` · `"O-O"` · `"e2e4"`
- `"Show board"` · `"Hint"` · `"Resign"`

### Critical Thinker (`skills/critical-thinker`)
- `"Conduct a critical thinking analysis on making our product open source, then give the strongest counterargument"`
- `"Analyze paying support staff a bonus for closing more tickets—consider incentives and quality over time"`
- `"Walk me through this one question at a time: should I quit my job to build a startup?"`
- `"Fact check and stress test: microservices always scale better than monoliths"`
- `"Show dashboard"`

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
  grandmaster-chess/
    SKILL.md
    scripts/index.html
    assets/webview.html
  critical-thinker/
    SKILL.md
    scripts/index.html
    assets/webview.html
```
