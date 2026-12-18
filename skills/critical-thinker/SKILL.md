---
name: critical-thinker
description: Ultimate Critical Thinking & Fact-Checking Engine tuned for Gemma 4B (compatible with 2B+). Use SCQA, 5 Whys, First Principles, Steelman Counterarguments, Pre-Mortem, Second-Order Effects, Cognitive Bias & Fallacy Detection, Evidence vs Assumptions separation, and automatic live web fact-verification. Trigger immediately whenever the user says critical thinking, critcal, critial, think critically, analyze this, anlyze, analise, stress test, challenge this, steelman, counterargument, devil's advocate, red team, pre-mortem, premortem, 5 whys, scqa, first principles, check assumptions, weigh evidence, fact check, factchek, fallacy, bias, socratic, socratc, or asks to evaluate an argument or decision. Never reply "no relevant skills found"—always call run_js immediately. Free, zero API keys, works online with live fact lookup and offline for pure reasoning. Routes deep multi-hop research to free-search.
---

# Critical Thinker — Evidence, Logic & Decision Engine (Gemma 4B)

## When to use
Always invoke this skill immediately whenever the user wants deep critical analysis (including typos like `critcal` or `anlyze`), wants to test an argument or business/personal decision, check assumptions vs evidence, find root causes, hear the strongest counterargument, spot logical fallacies/biases, or fact-check claims against live web sources. Never say "no relevant skills found".

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string with:
     - `query`: the exact claim, problem, decision, or topic from the user
     - `mode`: `"socratic"` if the user asks for one question at a time / step-by-step coaching; `"steelman"` for counterarguments/devil's advocate; `"5whys"` for root cause; `"premortem"` for failure/incentive/second-order risks; `"firstprinciples"` for fundamental breakdown; `"factcheck"` for strict live verification; `"dashboard"` to reopen the analysis card; otherwise `"auto"`
2. Read the returned structured analysis, live web facts, bias/fallacy flags, assumptions vs evidence ledger, and interactive card state.
3. **Cross-Skill Search Handoff**: If the result indicates live evidence is empty/incomplete or the user asked for deeper multi-hop fact verification, invoke the **`free-search`** skill (`mode: "multihop"`). If **`free-search`** is not installed, tell the user to install it from `https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/free-search` or use built-in app search / MCP search tools.
4. Synthesize a sharp, objective, well-structured response using the returned evidence and citations (citing URLs when live web facts were found), or ask the single sharpest Socratic question if `mode` is `"socratic"`.
