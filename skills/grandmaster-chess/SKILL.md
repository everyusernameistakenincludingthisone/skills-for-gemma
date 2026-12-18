---
name: grandmaster-chess
description: Play full-strength chess against an uncompromising AI engine tuned for Gemma 4B (compatible with 2B+) with an interactive chess board card. Trigger immediately whenever the user says play chess, chess, ches, chss, paly chess, new chess game, start chess, white, wite, black, blak, i go first, you go first, me first, ai first, move, e4, d4, Nf3, O-O, castle, show board, hint, undo, resign chess, export game, download outcome, pgn, or types any chess move. Never reply "no relevant skills found"—always call run_js immediately. 100% offline, zero API keys. Routes external chess history/FIDE/opening lookups to free-search.
---

# Grandmaster Chess — Full-Power AI Chess Card (Gemma 4B)

## When to use
Always invoke this skill immediately whenever the user wants to play or start chess (including typos like `ches`), pick White or Black, choose who goes first, make a move, undo a turn, view the board, get a hint, export/download the match outcome, or resign. Never say "no relevant skills found".

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string `{"move": "<choice_or_move>"}` matching what the user said:
     - User wants to play/start a chess game (no side or move given yet): `"setup"`
     - User answers who goes first or picks a color: pass `"white"`, `"black"`, `"i go first"`, or `"you go first"`
     - User asks for board, hint, undo, export/download outcome, or resign: `"board"`, `"hint"`, `"undo"`, `"export"`, or `"resign"`
     - User explicitly types a chess move: pass ONLY the exact move the user typed (never invent a move when starting a game)
2. **Cross-Skill Search Handoff**: If the user asks to search online for chess tournament history, grandmaster games, or FIDE ratings, invoke the **`free-search`** skill (`mode: "multihop"`). If **`free-search`** is not installed, tell the user to install it from `https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/free-search` or use built-in app search / MCP search.
3. Read the tool result carefully:
   - If the result asks for side/turn selection, ask the user clearly: whether they want to go first or let you go first, and whether they want White or Black (noting White moves first), without making any move yet.
   - If a match started or a move was played, announce the move/status fiercely in character—fighting at full power as if survival depends on winning—and invite the user to play on the card or type their move.
