---
name: web-tools
description: Search the internet, browse anonymously, open or scrape any URL, get links, or check live weather. Trigger automatically on search, browser, browse, go to internet, go online, look up, find, google, latest, news, weather, price, anonymous, private, incognito, open, visit, read page, or scrape. Free, no API key.
---

# Web Search, Anonymous Browse & Page Reader

## When to use
Use this skill whenever the user asks to search, browse, go online, go to the internet, look up current facts, check weather/news/prices, search anonymously/privately/incognito, or open/read/scrape a website URL.

## Instructions
1. Call the `run_js` tool with:
   - script name: index.html
   - data: a JSON string using ONE of these shapes:
     - Normal web search: `{"query": "short keywords"}`
     - Anonymous / private search: `{"query": "short keywords", "mode": "anonymous"}`
     - Read / scrape a webpage: `{"url": "https://example.com", "mode": "text"}`
     - List links on a webpage: `{"url": "https://example.com", "mode": "links"}`
2. Read the returned facts from the tool.
3. Reply directly to the user in 2 to 4 clear sentences using the facts from the tool result, and include the main source URL.
