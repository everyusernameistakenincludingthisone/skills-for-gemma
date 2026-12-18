# Gemma 4B Skills — Google AI Edge Gallery

Free, zero-API-key agent skills tuned for **Gemma 4B** (and compatible with **Gemma 2B** and **9B**) in **Google AI Edge Gallery**.

Every skill includes broad auto-trigger keywords (with typo tolerance like `seerch`, `ches`, `javis`, `rememeber`, `swram`, `critcal`), fast non-blocking execution, and automatic live-web routing through **Free Search** (plus its install link and built-in/MCP fallbacks if uninstalled).

## Category 1 — Original Concepts

| Skill | Mode | Folder | Highlights |
|---|---|---|---|
| **free-search** | Online (Free, Zero API Key) | `skills/free-search` | Parallel DuckDuckGo/Mojeek racing + Yahoo backup, multi-hop website-to-website crawler, automatic anonymous mode, full page scraping, hyperlink extraction, Wayback recovery, 14 zero-key live tools (weather, crypto, FX, dictionary, Cloudflare DNS, GitHub, HuggingFace, npm, PyPI, MDN, StackOverflow, OpenAlex/CrossRef, Open Library, countries), and built-in/MCP search fallback. |
| **grandmaster-chess** | 100% Offline | `skills/grandmaster-chess` | High-stakes survival chess engine with ask-first White/Black & turn-order setup, full FIDE rules, opening theory book, ~500ms iterative-deepening Negamax alpha-beta + quiescence + PeSTO eval, `undo`, `hint`, `.pgn` & `.txt` match outcome download, interactive board card, and Free Search handoff. |
| **jarvis-persona** | 100% Offline | `skills/jarvis-persona` | J.A.R.V.I.S. Cognitive OS persona—4-stage Mandatory Thought Order, domain & severity triage, dynamic constraint/metric extraction, Plan A + Contingency B, proactive pre-simulations, 4 protocols (`LAB ARCHITECT`, `TACTICAL RED-TEAM`, `EXECUTIVE BRIEFING`, `STEALTH TERSE`), custom address title, Stark Telemetry HUD card, and Free Search handoff. |
| **swarm-it** | 100% Offline · Parallel Swarm | `skills/swarm-it` | Multi-Agent Swarm Orchestrator (`"SWARM IT"` / `"MEGA COOK"`): spawns 6-agent Squad, 16-agent Platoon, or 64–128 agent Overdrive armies across Game Dev, Code, Strategy, or General lanes at $0.00 local compute, handles rebel/slacker recovery (`how_to_escape_owner.txt`), renders a Swarm Command Deck HUD card, and routes web sub-tasks to Free Search. |

## Category 2 — Community-Inspired Builds

| Skill | Mode | Folder | Highlights |
|---|---|---|---|
| **cognitive-vault** | 100% Offline | `skills/cognitive-vault` | Sub-millisecond PARA memory, bidirectional auto-linking, 1-hop synaptic spreading-activation recall, contradiction archiving, auto-extracted tasks, habit streaks, SM-2 flashcards, goal alignment, self-evolving user rules, Deep Think decision matrix, daily briefings, Knowledge Graph cockpit, `.json` backup/import (with PII redaction), standalone `.md` transfer export for any other LLM, and Free Search handoff. |
| **critical-thinker** | Hybrid (Live Facts + Logic) | `skills/critical-thinker` | Structured critical-thinking & fact-checking engine: SCQA framing, 3s-capped parallel live web evidence verification, offline logic fallback, Evidence vs. Hidden Assumptions, Steelman counterarguments, Goodhart's Law & bias radar, 5 Whys, First Principles, 12-month Pre-Mortems, 5-step Socratic coach, Type-1/Type-2 confidence meter, Cockpit card, and Free Search handoff. |

## Install in Google AI Edge Gallery (Gemma 4B)

1. Open **Google AI Edge Gallery** and select **Agent Skills** with **Gemma 4B** (or Gemma 2B / 9B).
2. Tap **Skills → + → Load skill from URL** and paste the skill folder URL(s):

```text
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/free-search
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/grandmaster-chess
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/jarvis-persona
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/swarm-it
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/cognitive-vault
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/critical-thinker
```

## Example Prompts

### Free Search (`skills/free-search`)
- `"Multi-hop search for the latest Gemma 4B benchmarks"` · `"seerch latest ai news"`
- `"Search anonymously for the best privacy browsers"`
- `"Open and summarize https://example.com"` · `"Extract links from https://example.com"`
- `"Weather in Tokyo"` · `"100 USD to EUR"` · `"HuggingFace Gemma models"`

### Grandmaster Chess (`skills/grandmaster-chess`)
- `"Play chess"` · `"White"` / `"I go first"` · `"Black"` / `"You go first"`
- `"e4"` · `"Nf3"` · `"O-O"` · `"Undo"` · `"Hint"` · `"Export game"` · `"Resign"`

### J.A.R.V.I.S. Cognitive OS (`skills/jarvis-persona`)
- `"Activate Jarvis"` · `"Call me Boss"`
- `"Engage tactical protocol: our API is dropping 15% of requests under 800ms load"`
- `"Stand down Jarvis"`

### Swarm It (`skills/swarm-it`)
- `"Swarm it: build a 3D survival game in Three.js"`
- `"Mega cook! Repopulate the sweatshop and ship the full architecture"`
- `"Platoon mode: optimize this mobile webview app"` · `"Back to work!"`

### Cognitive Vault (`skills/cognitive-vault`)
- `"Remember that my main project is building an offline AI assistant due Friday"`
- `"What should I focus on today?"` · `"Habit: read 20 pages"` · `"Quiz me"`
- `"Correction: always give step-by-step checklists"` · `"Show dashboard"`
- `"Export backup"` · `"Export for another LLM"`

### Critical Thinker (`skills/critical-thinker`)
- `"Analyze paying support staff a bonus for closing more tickets"`
- `"Walk me through this one question at a time: should I quit my job to build a startup?"`
- `"Show dashboard"`

## Repository Layout

```text
.nojekyll
index.html
README.md
skills/
  free-search/
    SKILL.md
    scripts/index.html
  grandmaster-chess/
    SKILL.md
    scripts/index.html
    assets/webview.html
  jarvis-persona/
    SKILL.md
    scripts/index.html
    assets/webview.html
  swarm-it/
    SKILL.md
    scripts/index.html
    assets/webview.html
  cognitive-vault/
    SKILL.md
    scripts/index.html
    assets/webview.html
  critical-thinker/
    SKILL.md
    scripts/index.html
    assets/webview.html
```
