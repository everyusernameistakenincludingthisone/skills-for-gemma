---
name: grandmaster-chess
description: Play full-strength chess against an uncompromising AI engine that fights at maximum power to win, with an interactive visual chess board card UI. Trigger automatically whenever the user says play chess, chess, new chess game, start chess, move e4, d4, Nf3, O-O, castle, play as white, play as black, show board, chess board, resign chess, or makes a chess move in SAN or coordinate notation (like e2e4). 100% offline, zero API keys.
---

# Grandmaster Chess — Full-Power AI Chess Card

## When to use
Use this skill whenever the user wants to start a chess game, make a chess move, switch sides, see the board, or resign.

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string with:
     - `move`: the user's chess move (like `"e4"`, `"Nf3"`, `"O-O"`, `"e2e4"`) or command (`"new"`, `"black"`, `"white"`, `"board"`, `"resign"`, `"hint"`)
2. Read the returned board state, engine move, evaluation score, and survival status from the tool result.
3. Announce the move played and respond fiercely in character—playing at absolute maximum effort as if victory is survival—and let the user use the interactive chess card or type their next move.
