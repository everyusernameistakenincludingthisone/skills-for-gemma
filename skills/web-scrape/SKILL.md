---
name: web-scrape
description: Open a website or URL and read its content or links. Trigger when the user gives a link or domain, or says open, visit, go to, read this page, scrape, summarize website, or get links. Free, no API key.
---

# Web page reader

## When to use
Use this skill whenever the user gives a URL or website name to open, read, summarize, scrape, or extract links from.

## Instructions
1. Call the `run_js` tool with:
   - script name: index.html
   - data: a JSON string with:
     - url: the full web address (example: https://example.com)
     - mode: "text" to read the page, or "links" to list links on the page
2. Read the returned page summary or links from the tool.
3. Reply directly to the user in 2 to 4 clear sentences using only the returned page content.
