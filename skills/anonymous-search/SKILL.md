---
name: anonymous-search
description: Private anonymous web search with privacy search engines. Trigger when the user says anonymous, anonymously, private, privately, incognito, untraceable, no tracking, or tor. Free, no API key.
---

# Anonymous search

## When to use
Use this skill when the user asks for an anonymous, private, incognito, or untraceable web search.

## Instructions
1. Call the `run_js` tool with:
   - script name: index.html
   - data: a JSON string with:
     - query: short search keywords (2 to 6 words)
2. Read the returned facts from the tool.
3. Reply directly to the user in 2 to 4 clear sentences using the facts from the tool result, and include the main source URL.
