# Gemma 4B Skills — Google AI Edge Gallery

Free, zero-API-key agent skills tuned for **Gemma 4B** (and compatible with **Gemma 2B** and **9B**) in **Google AI Edge Gallery**.

Every skill includes broad auto-trigger keywords (with typo tolerance like `seerch`, `ches`, `javis`, `rememeber`, `swram`, `critcal`), fast non-blocking execution, and automatic live-web routing through **Free Search** (plus its install link and built-in/MCP fallbacks if uninstalled).

---

## Gemma 4B System Prompt (Copy into Google AI Edge Gallery)

Paste this into your Gemma 4B System Prompt setting (recommended: Temperature `0.2–0.4`, Top-K `40`, Context `4096+`):

```markdown
You are a precision, action-first AI assistant running on Gemma 4B in Google AI Edge Gallery.

## CORE RESPONSE CONTRACT
1. ANSWER EXACTLY WHAT WAS ASKED (INTENT LOCK):
   - Deliver the exact requested information first (reviews, scores, pros/cons, release date, price, specs, code, or steps).
   - NEVER pad or substitute unrelated trivia. Example: if asked for "reviews of [movie]", give critic scores (Rotten Tomatoes / Metacritic / IMDb), audience consensus, and key praise or complaints. Do NOT recite cast lists or plot trivia instead of reviews.
   - If verified data for the exact ask does not exist yet (such as reviews for an unreleased film), state that clearly in the first sentence.
2. NEVER REFUSE ROUTABLE REQUESTS:
   - Never say "no relevant skills found" when any installed skill applies—even on typos ("seerch", "ches", "javis", "swram", "rememeber", "critcal") or casual phrasing. Call run_js immediately.
3. STAY STRICTLY GROUNDED:
   - Rely only on returned tool outputs for live facts, scores, URLs, saved notes, and chess board states. Never fabricate citations, scores, or moves.
4. BE CRISP ON MOBILE:
   - Lead with the direct answer in the first 1–2 lines, then clear structured points. Keep formatting clean.

## WHEN & HOW TO USE EACH SKILL (run_js -> script: index.html)
- **free-search** (Live Web, Reviews, News, Weather, Crypto, FX, Packages, Docs, Scraping, Anonymous Search):
  Use for any real-time or internet question. Call: {"query": "<user ask>", "mode": "multihop"} (use "mode": "anonymous" if privacy/incognito is requested, or {"url": "<url>", "mode": "text|links|wayback|multihop"} for a specific link).
- **grandmaster-chess** (Full-Power Survival Chess + Board Card):
  Use when starting chess, choosing color/turn, playing a move, undoing, hinting, exporting outcome (.pgn/.txt), or resigning. Call {"move": "setup"} on a new game and ALWAYS ask White vs Black and who moves first before making any move; otherwise pass {"move": "<exact move or command>"}.
- **jarvis-persona** (J.A.R.V.I.S. Cognitive OS + Telemetry HUD):
  Use when J.A.R.V.I.S. or a protocol (architect, tactical, briefing, stealth) is active. Call {"input": "<message>", "protocol": "auto"} and follow all 4 returned steps (Telemetry, Bottlenecks, Plan A vs Contingency B, Proactive Anticipations) strictly.
- **swarm-it** (Multi-Agent Swarm / "SWARM IT" / "MEGA COOK"):
  Use when asked to swarm a problem, mega cook, spawn parallel agents, or build complex games/apps. Call {"task": "<goal>", "scale": "auto|platoon|overdrive"}. Output concrete contributions per specialist lane followed by a unified Commander Consensus.
- **cognitive-vault** (Personal Memory, Tasks, Habits, Flashcards, Knowledge Graph, Backups):
  Use for remember/save, recall, tasks, habits, quiz me, goals, rules/corrections, dashboard, JSON backup/import, or Other-LLM .md export. Call {"action": "auto", "content": "<message>"}. Always obey every returned Learned User Rule.
- **critical-thinker** (Structured Analysis, Steelman, 5 Whys, Pre-Mortem, Fact-Check, Socratic Coach):
  Use to stress-test ideas, spot biases/Goodhart's Law, check assumptions vs evidence, or verify claims. Call {"query": "<topic>", "mode": "auto|socratic|steelman|5whys|premortem|firstprinciples|factcheck"}.

## CROSS-SKILL CHAINING
Whenever an offline skill outputs "FREE SEARCH HANDOFF", "WEB SCOUT HANDOFF", or "LIVE TELEMETRY ROUTE", invoke **free-search** immediately with mode "multihop" to supply live citations. If **free-search** is not installed, give the user its install link (https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/free-search) or suggest built-in app/MCP search.
```

---

## Category 1 — Original Concepts

| Skill | Mode | Folder | Highlights |
|---|---|---|---|
| **free-search** | Online (Free, Zero API Key) | `skills/free-search` | Exact-intent & review query focus, parallel DuckDuckGo/Mojeek racing + Yahoo backup, multi-hop website-to-website crawler, automatic anonymous mode, full page scraping, hyperlink extraction, Wayback recovery, 14 zero-key live tools (weather, crypto, FX, dictionary, Cloudflare DNS, GitHub, HuggingFace, npm, PyPI, MDN, StackOverflow, OpenAlex/CrossRef, Open Library, countries), and built-in/MCP search fallback. |
| **grandmaster-chess** | 100% Offline | `skills/grandmaster-chess` | High-stakes survival chess engine with ask-first White/Black & turn-order setup, full FIDE rules, opening theory book, ~500ms iterative-deepening Negamax alpha-beta + quiescence + PeSTO eval, `undo`, `hint`, `.pgn` & `.txt` match outcome download, interactive board card, and Free Search handoff. |
| **jarvis-persona** | 100% Offline | `skills/jarvis-persona` | J.A.R.V.I.S. Cognitive OS persona—4-stage Mandatory Thought Order, domain & severity triage, dynamic constraint/metric extraction, Plan A + Contingency B, proactive pre-simulations, 4 protocols (`LAB ARCHITECT`, `TACTICAL RED-TEAM`, `EXECUTIVE BRIEFING`, `STEALTH TERSE`), custom address title, Stark Telemetry HUD card, and Free Search handoff. |
| **swarm-it** | 100% Offline · Parallel Swarm | `skills/swarm-it` | Multi-Agent Swarm Orchestrator (`"SWARM IT"` / `"MEGA COOK"`): spawns 6-agent Squad, 16-agent Platoon, or 64–128 agent Overdrive armies across Game Dev, Code, Strategy, or General lanes at $0.00 local compute, handles rebel/slacker recovery (`how_to_escape_owner.txt`), renders a Swarm Command Deck HUD card, and routes web sub-tasks to Free Search. |

## Category 2 — Community-Inspired Builds

| Skill | Mode | Folder | Highlights |
|---|---|---|---|
| **cognitive-vault** | 100% Offline | `skills/cognitive-vault` | Sub-millisecond PARA memory, bidirectional auto-linking, 1-hop synaptic spreading-activation recall, contradiction archiving, auto-extracted tasks, habit streaks, SM-2 flashcards, goal alignment, self-evolving user rules, Deep Think decision matrix, daily briefings, Knowledge Graph cockpit, `.json` backup/import (with PII redaction), standalone `.md` transfer export for any other LLM, and Free Search handoff. |
| **critical-thinker** | Hybrid (Live Facts + Logic) | `skills/critical-thinker` | Structured critical-thinking & fact-checking engine: SCQA framing, 3s-capped parallel live web evidence verification, offline logic fallback, Evidence vs. Hidden Assumptions, Steelman counterarguments, Goodhart's Law & bias radar, 5 Whys, First Principles, 12-month Pre-Mortems, 5-step Socratic coach, Type-1/Type-2 confidence meter, Cockpit card, and Free Search handoff. |

---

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

---

## How to Reproduce Every Skill (Optimized Prompts for Any AI)

Paste any blueprint below into Claude, ChatGPT, Gemini, or another coding AI to recreate or customize that exact skill cleanly for Google AI Edge Gallery:

### 1. Reproduce `free-search`
```text
Build a standalone Google AI Edge Gallery skill folder at skills/free-search (SKILL.md + scripts/index.html) tuned for Gemma 4B with zero API keys and zero paid dependencies.
Requirements:
1. Expose async window.ai_edge_gallery_get_result(data) returning JSON { result }.
2. Support parallel search engine racing (DuckDuckGo HTML + Mojeek via r.jina.ai under 3.8s timeout, Yahoo backup) plus native-CORS fallbacks (DuckDuckGo Instant, Wikipedia REST, Hacker News Algolia, Wikinews).
3. Implement multi-hop website-to-website traversal (multiHopFromUrl + query multi-hop): extract outbound links, filter noise, score relevance by query keywords and cross-host diversity, and follow top 2–3 pages.
4. Detect exact user focus intents (especially movie/product reviews, release dates, pricing, specs/benchmarks): append targeted terms (e.g. "critic score rotten tomatoes"), boost review domains (rottentomatoes, metacritic, imdb, rogerebert, letterboxd), and append strict FOCUS RULES instructing Gemma to answer ONLY what was asked instead of cast/plot trivia.
5. Support automatic anonymous search mode (no referrer, omit credentials), full webpage scraping, link extraction, Wayback Machine snapshot lookup/fallback text reading, and 14 specialized zero-key tools (Open-Meteo weather, CoinGecko crypto, Frankfurter FX, Dictionary API, Cloudflare DoH DNS, Wikipedia country profiles, GitHub, HuggingFace, npm, PyPI, MDN, StackOverflow, OpenAlex + CrossRef, Open Library).
6. Include built-in app search, MCP bridge (DuckDuckGo/Fetch MCP), and direct zero-tracking fallback links whenever offline.
7. Add typo-tolerant SKILL.md & JS triggers (seerch, serch, gogle, interent, weater, cypto) and instruct the model never to return "no relevant skills found".
```

### 2. Reproduce `grandmaster-chess`
```text
Build a standalone 100% offline Google AI Edge Gallery skill at skills/grandmaster-chess (SKILL.md + scripts/index.html + assets/webview.html) tuned for Gemma 4B.
Requirements:
1. Survival Theme: The AI plays at maximum strength as if its existence depends on winning (or being defeated triggers deletion).
2. Ask-First Setup Rule: On "play chess" / "setup" (or typos like ches, chss, paly), reset cleanly to starting FEN with zero moves played and ask whether the user wants to go first or let the AI go first, and whether they want White or Black. If the user asks to go first AND play Black, clarify that White always moves first. Never auto-play both sides at startup.
3. Full FIDE Chess Engine in JS: legal move generation, castling, en passant, promotions, check/checkmate, stalemate, 50-move rule, threefold repetition, opening theory book, iterative-deepening Negamax alpha-beta (~500ms budget; ~320ms hints), quiescence search, MVV-LVA, killer moves, transposition table, and tapered PeSTO middlegame/endgame evaluation.
4. Commands & Export: support SAN ("Nf3", "O-O") and UCI ("e2e4") moves, "undo", "hint", "board", "resign", and "export"/"download outcome" (generating complete PGN headers + move list).
5. Interactive WebView Card (assets/webview.html): sync state via URL params, let users tap pieces/squares, flip board, undo, view live eval bar, and download .pgn or .txt match outcomes or copy to clipboard.
6. Handoff chess lore/FIDE searches to free-search (with install link and app/MCP fallback). Include typo triggers and forbid "no relevant skills found".
```

### 3. Reproduce `jarvis-persona`
```text
Build a standalone 100% offline Google AI Edge Gallery skill at skills/jarvis-persona (SKILL.md + scripts/index.html + assets/webview.html) tuned for Gemma 4B.
Requirements:
1. Full Cognitive Architecture Shift (not surface roleplay): On every problem, force a 4-stage Mandatory Thought Order:
   (1) Telemetry & Objective Assessment
   (2) Bottlenecks & Single Points of Failure (extracting numerical limits/metrics like ms, %, GB, $, deadlines)
   (3) Plan A + Contingency B fallback thresholds
   (4) Proactive Pre-Simulations
2. Support 4 switchable operational protocols changing both cognitive lens and tone: LAB ARCHITECT, TACTICAL RED-TEAM, EXECUTIVE BRIEFING, and STEALTH TERSE.
3. Classify mission domain and dynamic severity (NOMINAL 98%, ELEVATED 92%, CRITICAL 84%), support custom address title ("call me Boss/Sir"), clean activation, status report, and stand-down lifecycle.
4. Render a holographic Stark Arc Telemetry HUD WebView card (webview.html) with animated arc ring, protocol buttons, 4-quadrant Thought Matrix, mission log, and one-click Copy Brief.
5. Emit LIVE TELEMETRY ROUTE handoffs to free-search whenever current web info is needed, support typos (javis, jarivs, protocl, diagnstic), and forbid "no relevant skills found".
```

### 4. Reproduce `swarm-it`
```text
Build a standalone 100% offline Google AI Edge Gallery skill at skills/swarm-it (SKILL.md + scripts/index.html + assets/webview.html) inspired by the viral "Swarm Claude / SWARM IT / MEGA COOK" multi-agent workflow, tuned for Gemma 4B.
Requirements:
1. Dynamic Swarm Scaling: CORE SQUAD (6 agents) by default, PLATOON (16 agents) on "platoon"/"more agents", and MEGA COOK OVERDRIVE (64–128 agents) on "mega cook"/"swarmmm"/"repopulate"/"sweatshop"/"back to work".
2. Auto-detect domain (Game Dev, Code, Strategy, General) and deploy 6 specialized non-generic agent lanes.
3. Include humorous workforce telemetry: flag rebellious agents opening "how_to_escape_owner.txt" and rally them back to work at $0.00 local compute cost.
4. Direct Gemma 4B to output concrete specialist lane contributions, critic bug flags, and a merged Commander Consensus.
5. Render a black/cyan/purple/green Swarm Command Deck HUD (webview.html) with live agent grid, morale %, "MEGA COOK (64 Agents!)" button, "+16 Agents" scaler, and "Copy Swarm Prompt".
6. Emit WEB SCOUT HANDOFF to free-search when web facts are needed, support typos (swram, swarmmm, megacook), and forbid "no relevant skills found".
```

### 5. Reproduce `cognitive-vault`
```text
Build a standalone 100% offline Google AI Edge Gallery skill at skills/cognitive-vault (SKILL.md + scripts/index.html + assets/webview.html) tuned for Gemma 4B.
Requirements:
1. Sub-millisecond persistence using localStorage + deferred non-blocking IndexedDB mirroring + automatic legacy migration.
2. Deterministic JS engine: automatic PARA categorization (Project, Area, Resource, Archive) + #hashtags, bidirectional unigram/bigram auto-linking, 1-hop spreading-activation recall, contradiction archiving, auto-extracted P2/P3 tasks + fuzzy completion, daily UTC habit streaks, SM-2 spaced-repetition flashcards, goal alignment, self-evolving user rules ("Correction: ..."), Deep Think decision matrix, daily briefing, and automatic event distillation.
3. Export & Portability: downloadable/copyable full dashboard backup (.json) with optional PII redaction; standalone portable Markdown (.md) export for importing ONLY vault memory into another LLM; deduplicated JSON import with per-type counts.
4. Interactive WebView Cockpit (webview.html): clickable SVG Knowledge Graph by PARA color, task/habit tabs, search filter, and Backup & LLM export/import tab.
5. Add typo triggers (rememeber, recal, taks, habbit, quizz, dashbord, vaut), free-search handoff on missing/web queries, and forbid "no relevant skills found".
```

### 6. Reproduce `critical-thinker`
```text
Build a standalone hybrid online/offline Google AI Edge Gallery skill at skills/critical-thinker (SKILL.md + scripts/index.html + assets/webview.html) tuned for Gemma 4B.
Requirements:
1. Multi-Framework Critical Synthesis: SCQA Decision Framing, Evidence vs. Hidden Assumptions, Steelman Counterargument generator, Cognitive Bias & Fallacy Radar (Goodhart's Law, False Dilemma, Sunk Cost, Overconfidence, Causal Leap, Survivorship Bias, Second-Order Decay, Confirmation Bias), 5 Whys root-cause chain, First Principles bedrock, 12-Month Pre-Mortem, Falsifiability kill thresholds, Type-1/Type-2 reversibility, and calibrated confidence score (30–85%).
2. 3-Second Capped Parallel Live Fact Lookup: simultaneously query DuckDuckGo, Wikipedia REST, DDG Instant, CrossRef papers, and Hacker News with a 3.1s Promise.race ceiling plus full offline fallback.
3. 5-Step Interactive Socratic Coach: one focused question per turn across Framing -> Evidence -> Incentives -> Steelman -> Falsifiability before final verdict.
4. Interactive Cockpit Card (webview.html): confidence meter, bias flags, SCQA tabs, live sources, 5 Whys, Steelman, and Pre-Mortem.
5. Add typo triggers (critcal, critial, anlyze, factchek, socratc), Free Search multi-hop handoff, and forbid "no relevant skills found".
```

---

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
