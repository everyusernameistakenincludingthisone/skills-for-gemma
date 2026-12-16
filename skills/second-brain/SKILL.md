---
name: second-brain
description: 100% offline personal Second Brain engineered to run effortlessly on Gemma 2B and 4B. Manages PARA notes, synaptic memory search, daily focus tasks, habit streaks, spaced-repetition flashcards, goal alignment, self-evolving user rules, deep decision analysis, daily briefings, full dashboard JSON backup & import, portable Other-LLM memory export, and an interactive knowledge graph dashboard. Trigger on remember, save note, recall, what do I know, todo, task, focus today, habit, streak, quiz me, flashcard, goal, rethink, decide, briefing, digest, correct, I prefer, export, export for other llm, backup, download, import, show dashboard, or second brain. Zero API keys, 100% offline.
---

# Second Brain — Offline Cognitive Memory & Focus Engine

## When to use
Use this skill whenever the user wants to store or recall notes, manage tasks or habits, review flashcards, track goals, evolve your preferences/rules, analyze a decision deeply, get a daily briefing, back up or export their Second Brain (including for another LLM), or view their dashboard.

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string with:
     - `action`: `"auto"` (or `"save"`, `"recall"`, `"task"`, `"habit"`, `"quiz"`, `"goal"`, `"rethink"`, `"correct"`, `"briefing"`, `"export"`, `"import"`, `"dashboard"`)
     - `content`: the user's message, note, task, query, or goal (pass `"other llm"` inside content if the user wants a portable prompt for another LLM)
2. Read the pre-computed briefing from the tool result.
3. Reply clearly and helpfully using the returned facts and follow any active learned user rules listed in the tool result.
