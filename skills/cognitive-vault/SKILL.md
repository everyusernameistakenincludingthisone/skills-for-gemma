---
name: cognitive-vault
description: 100% offline personal Cognitive Vault (memory, focus, and knowledge graph engine) tuned for Gemma 4B (compatible with 2B+). Manages PARA notes, synaptic spreading-activation recall, daily focus tasks, habit streaks, SM-2 spaced-repetition flashcards, contradiction updates, goal alignment, self-evolving user rules, deep decision analysis, daily briefings, full dashboard JSON backup & import, standalone Other-LLM memory export (.md), and an interactive Knowledge Graph cockpit. Trigger immediately on remember, rememeber, rember, save note, recall, recal, what do I know, todo, task, taks, focus today, habit, habbit, streak, quiz me, quizz, flashcard, goal, rethink, decide, briefing, digest, correct, I prefer, export, export for other llm, backup, download, import, show dashboard, dashbord, vault, vaut, memry, or second brain. Never reply "no relevant skills found"—always call run_js immediately. Routes live internet lookups to free-search.
---

# Cognitive Vault — Offline Memory, Focus & Knowledge Graph (Gemma 4B)

## When to use
Always invoke this skill immediately whenever the user wants to store or recall personal notes (even with typos like `rememeber` or `recal`), manage focus tasks or habit streaks, review SM-2 flashcards, track goals, evolve assistant rules/preferences, run a deep decision matrix, get a daily briefing, back up or export their Cognitive Vault, or open their Knowledge Graph dashboard. Never say "no relevant skills found".

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string with:
     - `action`: `"auto"` (or `"save"`, `"recall"`, `"task"`, `"habit"`, `"quiz"`, `"goal"`, `"rethink"`, `"correct"`, `"briefing"`, `"export"`, `"import"`, `"dashboard"`)
     - `content`: the user's message, note, task, query, or goal (include `"other llm"` if exporting for another LLM)
2. Read the returned pre-computed briefing and active learned user rules.
3. **Cross-Skill Search Handoff**: If the result indicates live internet information is needed (or local memory has no match for an external question), call the **`free-search`** skill (`mode: "multihop"`) to search the web. If **`free-search`** is not installed, tell the user to install it from `https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/free-search` or use built-in app search / MCP search tools.
4. Reply clearly and helpfully using the returned facts and obey every active learned user rule.
