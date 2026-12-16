---
name: web-search
description: Search the internet for current information, weather, news, prices, or facts. Trigger automatically on search, browser, browse, go to internet, go online, look up, find, google, latest, news, today, price, weather, who is, or what is. Automatically uses anonymous search if asked for private or anonymous search. Free, no API key.
---

# Web search

## When to use
Use this skill whenever the user asks to search, browse, open the browser, go online, go to the internet, or asks for recent, live, or real-world facts.

## Instructions
1. Call the `run_js` tool with:
   - script name: index.html
   - data: a JSON string with:
     - query: short search keywords (2 to 6 words)
2. Read the returned facts from the tool.
3. Reply directly to the user in 2 to 4 clear sentences using the facts from the tool result, and include the main source URL.
