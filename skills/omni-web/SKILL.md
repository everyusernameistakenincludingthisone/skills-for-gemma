---
name: omni-web
description: All-in-one free web search, anonymous search, webpage scraping, link extraction, live weather, crypto prices, currency conversion, dictionary, GitHub repos, StackOverflow, Wikipedia, books, academic papers, countries, DNS, and Wayback archive tool. Trigger automatically whenever the user says search, browser, browse, go to internet, go online, look up, find, google, latest, news, weather, price, crypto, currency, convert, define, dictionary, github, stackoverflow, paper, research, book, country, dns, wayback, archive, open, visit, read page, scrape, links, anonymous, anonymously, private, incognito, untraceable, or tor. Free, no API key.
---

# Omni Web — Complete Internet, Anonymous Search & Web Scraping Tool

## When to use
Use this skill whenever the user wants live information from the internet, wants to browse or search (normally or anonymously/privately), asks about current events, weather, crypto prices, currency conversion, definitions, repositories, programming Q&A, books, research papers, countries, DNS records, or wants to open, read, scrape, or extract links from any URL.

## Instructions
1. Call the `run_js` tool with:
   - script name: index.html
   - data: a JSON string with one of these fields:
     - `{"query": "user search keywords or question"}` for normal web search, news, weather, crypto, currency, dictionary, repos, papers, books, countries, or DNS
     - `{"query": "user search keywords", "mode": "anonymous"}` when the user asks for anonymous, private, incognito, or untraceable search
     - `{"url": "https://example.com", "mode": "text"}` to read and scrape full page content
     - `{"url": "https://example.com", "mode": "links"}` to extract hyperlinks from a page
     - `{"url": "https://example.com", "mode": "wayback"}` to check Internet Archive Wayback snapshots
2. Read the returned data from the tool carefully.
3. Provide a thorough, well-structured, unrestricted answer based on the returned facts, including as much helpful detail as the user needs and citing the source URLs.
