---
name: second-brain
description: 100% offline self-evolving personal Second Brain, PARA note manager, goal tracker, memory recall, ReAct planner, and reflection engine tuned for Gemma 2B and 4B. Trigger automatically when the user says remember, save note, note this, recall, what do I know, my notes, my goals, add goal, goal progress, rethink this, analyze, plan, correct, always do, I prefer, evolve, distill, export capsule, import capsule, show dashboard, or second brain. Zero API keys, works completely offline.
---

# Second Brain — Offline Self-Evolving Memory & Planner

## When to use
Use this skill whenever the user wants to save thoughts/notes, recall past knowledge, track goals, correct your behavior or preferences, run a structured rethinking/planning cycle, export or import knowledge capsules, or view their Second Brain dashboard.

## Instructions
1. Call the `run_js` tool with:
   - script name: index.html
   - data: a JSON string with:
     - `action`: one of `"save"`, `"recall"`, `"goal"`, `"rethink"`, `"correct"`, `"distill"`, `"export"`, `"import"`, `"dashboard"` (if unsure, pass `"auto"` or omit `action`)
     - `content`: the user's note, query, goal, correction, or topic
2. Read the returned memory context, goal alignment, and active user rules from the tool.
3. Respond naturally and helpfully using the returned memory context and follow any active learned user rules listed in the tool output.
