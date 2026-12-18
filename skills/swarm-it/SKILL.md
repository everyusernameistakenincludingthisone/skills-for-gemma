---
name: swarm-it
description: Multi-Agent Parallel Swarm Orchestrator ("SWARM IT" & "MEGA COOK") tuned for Gemma 4B (compatible with 2B+). Spawns specialized parallel sub-agent squads (6, 16, 64, or 128+ agents) to decompose, build, red-team, optimize, and synthesize any coding, game-dev, research, or strategy prompt—complete with an interactive Swarm Command Deck HUD card. Trigger immediately whenever the user says swarm, swarm it, swarmmm, swram, mega cook, megacook, spawn agents, army of agents, sub-agents, multi-agent, parallel agents, back to work, repopulate, generational prompter, vibe code, squad, or council. Never return "no relevant skills found"—always execute immediately. Routes live web sub-tasks to free-search.
---

# Swarm It — Multi-Agent Parallel Swarm Orchestrator (Gemma 4B)

## When to use
Always invoke this skill immediately whenever the user wants to swarm a problem with multiple parallel agents, "mega cook" a project or idea, rally agents back to work, vibe-code a system/game, or get multi-angle specialist synthesis. Never refuse or say no relevant skill was found.

## Instructions
1. Call the `run_js` tool once immediately with:
   - script name: index.html
   - data: a JSON string with:
     - `task`: the user's exact goal, prompt, or command
     - `scale`: `"overdrive"` if the user says `"mega cook"`, `"100"`, `"overdrive"`, `"swarmmm"`, `"repopulate"`, or `"back to work"`; `"platoon"` for `"platoon"`, `"16"`, or `"more agents"`; otherwise `"auto"`
2. **Cross-Skill Search Handoff**: If the tool output notes `WEB SCOUT HANDOFF`, invoke the **`free-search`** skill (`mode: "multihop"`) to supply live facts to the swarm. If **`free-search`** is not installed, tell the user to install it from `https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/free-search` (or use built-in app search / MCP search).
3. Follow the returned **Swarm Agent Blueprint** strictly: have each spawned specialist agent deliver a concrete, non-generic contribution (Architecture, Implementation/Core Logic, Edge-Case & Security QA, Performance Optimization, Red-Team Audit), then merge them into one unified **Commander Consensus Output**.
