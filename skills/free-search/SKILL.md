---
name: free-search
description: All-in-one free web search, p search (strict 4-site curated search), n search (Pastebin resource index search), multi-hop research crawler, anonymous search, webpage scraping, link extraction, live weather, crypto prices, currency conversion, dictionary, GitHub repos, npm, PyPI, HuggingFace models, StackOverflow, MDN, Wikipedia, Open Library, CrossRef & OpenAlex academic papers, countries, DNS, and Wayback archive tool for Gemma 4B & 2B. Always execute immediately whenever the user says p search, n search, free search, search, seerch, serch, sarch, multi hop, dig deeper, browser, browse, brows, go to internet, go online, web, online, internet, interent, look up, find, google, gogle, latest, news, weather, weater, price, crypto, cypto, currency, convert, define, dictionary, github, npm, pypi, huggingface, stackoverflow, mdn, paper, research, book, country, dns, wayback, archive, open, visit, read page, scrape, scrap, links, anonymous, anonymously, private, incognito, untraceable, tor, or mcp. Never reply "no relevant skills found"—always call run_js immediately. Free, zero API keys.
---

# Free Search — Multi-Hop Internet, Curated P/N Search & Knowledge Engine

## When to use
Always invoke this skill immediately whenever the user (even with typos like `seerch`, `serch`, or `interent`), starts with `p search` / `n search`, or another skill (`swarm-it`, `critical-thinker`, `cognitive-vault`, `jarvis-persona`, `grandmaster-chess`) needs live internet search, curated directory discovery, Pastebin index parsing, multi-hop research, anonymous search, webpage scraping, archive lookup, or specialized live data. Never say "no relevant skills found".

## Command Routing
1. **`p search <query>` (or `p search`)**:
   - Call `run_js` (`script: index.html`) with `{"query": "p search <query>"}` (or `{"mode": "p_search", "query": "<query>"}`).
   - Searches strictly and exclusively within `mediasavvy.pages.dev`, `champagne.pages.dev`, `fmhy.net`, and `tbcpl.lol`—never crawls or returns URLs outside those 4 seed domains.
   - Returns compact structured JSON (`< 3.5 KB`) with `verified` status tags. Present only those verified sections, tools, and seed URLs.
2. **`n search <query>` (or `n search`)**:
   - Call `run_js` (`script: index.html`) with `{"query": "n search <query>"}` (or `{"mode": "n_search", "query": "<query>", "url": "<optional pastebin raw url>"}`).
   - Searches `https://pastebin.com/raw/u0wYn7E7` (or a user-specified Pastebin URL) and returns matching categories, tool names, direct URLs, and `verified` status tags in compact JSON (`< 3.5 KB`).
3. **General Web Search & Specialized Tools**:
   - `{"query": "user keywords or question", "mode": "multihop"}` for multi-hop website-to-website research
   - `{"query": "user search keywords or question"}` for DuckDuckGo/Mojeek/Wikipedia search, weather, crypto, currency, dictionary, repos, packages, HuggingFace models, MDN, papers, books, countries, or DNS
   - `{"query": "user search keywords", "mode": "anonymous"}` for anonymous/incognito search
   - `{"url": "https://example.com", "mode": "text|links|wayback|multihop"}` for reading pages, links, or Wayback archives
4. **Answer Exactly What Was Asked**: Deliver the exact information requested (for example, if asked for *reviews*, give critic scores, review consensus, praise/complaints—do NOT substitute unrelated cast or plot trivia). Cite only returned URLs.
