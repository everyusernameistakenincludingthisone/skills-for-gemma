---
name: free-search
description: All-in-one free web search, multi-hop research crawler, anonymous search, webpage scraping, link extraction, live weather, crypto prices, currency conversion, dictionary, GitHub repos, npm, PyPI, HuggingFace models, StackOverflow, MDN, Wikipedia, Open Library, CrossRef & OpenAlex academic papers, countries, DNS, and Wayback archive tool for Gemma 4B. Always execute immediately whenever the user says free search, search, seerch, serch, sarch, multi hop, dig deeper, browser, browse, brows, go to internet, go online, web, online, internet, interent, look up, find, google, gogle, latest, news, weather, weater, price, crypto, cypto, currency, convert, define, dictionary, github, npm, pypi, huggingface, stackoverflow, mdn, paper, research, book, country, dns, wayback, archive, open, visit, read page, scrape, scrap, links, anonymous, anonymously, private, incognito, untraceable, tor, or mcp. Never reply "no relevant skills found"—always call run_js immediately. Free, zero API keys.
---

# Free Search — Multi-Hop Internet, Anonymous Search & Knowledge Engine (Gemma 4B)

## When to use
Always invoke this skill immediately whenever the user (even with typos like `seerch`, `serch`, or `interent`) or another skill (`swarm-it`, `critical-thinker`, `cognitive-vault`, `jarvis-persona`, `grandmaster-chess`) needs live internet search, multi-hop website-to-website research, anonymous search, webpage scraping, link extraction, archive lookup, or specialized live data. Never say "no relevant skills found".

## Instructions
1. Call the `run_js` tool once with:
   - script name: index.html
   - data: a JSON string with one of these fields:
     - `{"query": "user keywords or question", "mode": "multihop"}` for multi-hop website-to-website research (follows search hits -> extracts page links -> hops into relevant external/sub-pages for concrete details)
     - `{"query": "user search keywords or question"}` for fast web search, news, weather, crypto, currency, dictionary, repos, packages, HuggingFace models, MDN, papers, books, countries, or DNS
     - `{"query": "user search keywords", "mode": "anonymous"}` when the user asks for anonymous, private, incognito, or untraceable search
     - `{"url": "https://example.com", "mode": "multihop", "query": "target topic"}` to scrape a starting page and hop across its most relevant linked sub-pages
     - `{"url": "https://example.com", "mode": "text"}` to read and scrape full page content (automatically falls back to Wayback archived text if live fetch fails)
     - `{"url": "https://example.com", "mode": "links"}` to extract hyperlinks from a page
     - `{"url": "https://example.com", "mode": "wayback"}` to check Internet Archive Wayback snapshots
2. Read the returned multi-hop trace, extracted facts, focus rule, and citations carefully.
3. **Answer Exactly What Was Asked**: Deliver the exact information requested (for example, if asked for *reviews*, give critic scores, review consensus, praise/complaints—do NOT substitute unrelated cast or plot trivia). If specific details like critic reviews are not published yet, state that explicitly and cite the returned URLs.
