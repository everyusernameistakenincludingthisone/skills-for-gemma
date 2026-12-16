---
name: critical-thinker
description: Ultimate Critical Thinking & Fact-Checking Engine tuned for Gemma 2B. Use SCQA, 5 Whys, First Principles, Steelman Counterarguments, Pre-Mortem, Second-Order Effects, Cognitive Bias & Fallacy Detection, Evidence vs Assumptions separation, and automatic live web fact-verification. Trigger automatically whenever the user says critical thinking, think critically, analyze this, stress test, challenge this, steelman, counterargument, devil's advocate, red team, pre-mortem, 5 whys, scqa, first principles, check assumptions, weigh evidence, fact check, fallacy, bias, socratic, or asks to evaluate an argument or decision. Free, zero API keys, works online with live fact lookup and offline for pure reasoning.
---

# Critical Thinker — Evidence, Logic & Decision Engine

## When to use
Use this skill whenever the user wants deep critical analysis, wants to test an argument or business/personal decision, check assumptions vs evidence, find root causes, hear the strongest counterargument, spot logical fallacies/biases, or fact-check claims against live web sources.

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string with:
     - `query`: the exact claim, problem, decision, or topic from the user
     - `mode`: `"socratic"` if the user asks for one question at a time / step-by-step coaching; `"steelman"` for counterarguments/devil's advocate; `"5whys"` for root cause; `"premortem"` for failure/incentive/second-order risks; `"firstprinciples"` for fundamental breakdown; `"factcheck"` for strict live verification; `"dashboard"` to reopen the analysis card; otherwise `"auto"`
2. Read the returned structured analysis, live web facts, bias/fallacy flags, assumptions vs evidence ledger, and interactive card state.
3. Synthesize a sharp, objective, well-structured response using the returned evidence and citations (citing URLs when live web facts were found), or ask the single sharpest Socratic question if `mode` is `"socratic"`.
