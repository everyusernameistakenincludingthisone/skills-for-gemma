---
name: anonymous-search
description: Private anonymous web search. Use when the user says anonymous, anonymously, private, privately, incognito, untraceable, no tracking, or tor. Uses privacy search engines, free, no API key.
---

# Anonymous search

## When to use
Use this skill ONLY when the user asks for an anonymous, private, incognito or untraceable search. For normal searches use web-search instead.

## Instructions
1. Call the `run_js` tool with these exact parameters:
   - script name: index.html
   - data: a JSON string with one field:
     - query: the short search words (2 to 6 words, without the word anonymous)
2. Read the tool result. It contains numbered results from privacy search engines.
3. Answer the user in 2 to 5 sentences using ONLY the tool result. Add the source URL at the end.
4. If the result says SEARCH FAILED, say the search failed and offer to try again. Never make up an answer.
5. Never refuse after the tool has returned results. The results are the answer.

## Important
- Call the tool only ONCE per user request. Never call it again, never retry, never repeat your own plan.
- After the tool result arrives, write the final answer immediately.
