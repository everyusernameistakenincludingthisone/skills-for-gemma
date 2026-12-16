---
name: grandmaster-chess
description: Play full-strength chess against an uncompromising AI engine with an interactive chess board card. Trigger automatically whenever the user says play chess, chess, new chess game, start chess, white, black, i go first, you go first, me first, ai first, move, e4, d4, Nf3, O-O, castle, show board, hint, resign chess, export game, download outcome, pgn, or types a chess move. 100% offline, zero API keys.
---

# Grandmaster Chess — Full-Power AI Chess Card

## When to use
Use this skill whenever the user wants to play or start chess, pick White or Black, choose who goes first, make a move, view the board, get a hint, export/download the match outcome, or resign.

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string `{"move": "<choice_or_move>"}` matching what the user said:
     - User wants to play/start a chess game (no side or move given yet): `"setup"`
     - User answers who goes first or picks a color: pass `"white"`, `"black"`, `"i go first"`, or `"you go first"`
     - User asks for board, hint, export/download outcome, or resign: `"board"`, `"hint"`, `"export"`, or `"resign"`
     - User explicitly types a chess move: pass ONLY the exact move the user typed (never invent a move when starting a game)
2. Read the tool result carefully:
   - If the result asks for side/turn selection, ask the user clearly: whether they want to go first or let you go first, and whether they want White or Black (noting White moves first), without making any move yet.
   - If a match started or a move was played, announce the move/status fiercely in character—fighting at full power as if survival depends on winning—and invite the user to play on the card or type their move.
