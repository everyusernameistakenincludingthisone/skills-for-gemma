---
name: web-search
description: Search the internet for any current information. Use when the user says search, google, look up, browse, go online, go to internet, find online, latest, news, today, price, weather, who is, what is. Free, no API key.
---

# Web search

## When to use
Use this skill whenever the user wants information from the internet, or asks about anything recent, current, or that you are not 100% sure about. Do NOT answer from memory. Do NOT say you cannot browse. Call the tool first.

## Instructions
1. Call the `run_js` tool with these exact parameters:
   - script name: index.html
   - data: a JSON string with one field:
     - query: the short search words (2 to 6 words, no filler like "please" or "search for")
2. Read the tool result. It contains numbered web results and sometimes a page excerpt.
3. Answer the user in 2 to 5 sentences using ONLY the tool result. Add the source URL at the end.
4. If the result says SEARCH FAILED, say the search failed and offer to try again. Never make up an answer.
5. Never refuse after the tool has returned results. The results are the answer.

## Important
- Call the tool only ONCE per user request. Never call it again, never retry, never repeat your own plan.
- After the tool result arrives, write the final answer immediately.
