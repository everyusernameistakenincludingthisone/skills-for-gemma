---
name: web-scrape
description: Open a website or URL and read its content. Use when the user gives a link or web address, or says open, visit, go to, read this page, scrape, summarize this website, or get links from a page. Free, no API key.
---

# Web page reader

## When to use
Use this skill when the user gives a URL or website name and wants you to open, read, summarize, scrape or extract something from it.

## Instructions
1. Call the `run_js` tool with these exact parameters:
   - script name: index.html
   - data: a JSON string with these fields:
     - url: the full web address (example: https://example.com)
     - mode: "text" to read the page (default), or "links" to list the links on the page
2. Read the tool result. It contains the real page content or links.
3. Summarize or answer from the result in 2 to 5 sentences. Do not add facts that are not in the result.
4. If the result says COULD NOT OPEN THE PAGE, tell the user and suggest web-search instead.
5. Never say you cannot open websites after the tool has returned content.

## Important
- Call the tool only ONCE per user request. Never call it again, never retry, never repeat your own plan.
- After the tool result arrives, write the final answer immediately.
