# Gemma Skills

A collection of agent skills for Gemma models running in the Google AI Edge Gallery app. Every skill is free to use and needs no API key or account.

New skills will be added over time. Each skill lives in its own folder under `skills/`.

## Skills

| Skill | Folder | What it does |
|---|---|---|
| web-search | `skills/web-search` | Searches the internet and answers from the results. Triggered by words like search, google, look up, browse, go online, latest, news, price. Tries DuckDuckGo, then Bing, then Mojeek, then DuckDuckGo instant answers and Wikipedia as a fallback, and reads the top result for extra text. |
| anonymous-search | `skills/anonymous-search` | Same as web-search but only uses privacy focused engines (DuckDuckGo and Mojeek) through a proxy, with no cookies and no referrer. Triggered by words like anonymous, private, incognito, untraceable. |
| web-scrape | `skills/web-scrape` | Opens a URL and reads the page as clean text, or lists the links on the page. Triggered by a link or words like open, visit, read this page, scrape. |

## How to use a skill in the app

1. Open Google AI Edge Gallery and start the Agent Skills use case with a Gemma model.
2. Tap the Skills chip to open the Skill Manager.
3. Tap the plus button and choose Load skill from URL.
4. Paste the link to the skill folder (see below) and confirm.
5. Make sure the skill is switched on, then ask the model something that matches it, for example "search anonymously for the latest linux kernel version".

### Which link to add

The link must point to the skill folder, not to the SKILL.md file itself. To check a link, open `<link>/SKILL.md` in a browser. If you see the raw text of the skill, the link is correct and you add it without the `/SKILL.md` part.

For skills that run JavaScript (all three skills above), the link cannot be a `raw.githubusercontent.com` link. Raw GitHub serves files as plain text, so the app cannot run the script. Host the repository with GitHub Pages and use the Pages link instead:

```
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/web-search
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/anonymous-search
https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/web-scrape
```

The raw link of the SKILL.md file works for text-only skills (skills that have only a SKILL.md and no scripts folder):

```
https://raw.githubusercontent.com/everyusernameistakenincludingthisone/skills-for-gemma/main/skills/SKILL_NAME/SKILL.md
```

Replace everyusernameistakenincludingthisone and skills-for-gemma with your own values. If the skill does not load, the skill folder name must match the `name` in its SKILL.md.

### Turning on GitHub Pages

1. In the repository on GitHub, open Settings, then Pages.
2. Under Build and deployment, set the source to Deploy from a branch.
3. Pick the `main` branch and the `/ (root)` folder, then save.
4. Wait a minute or two for the site to publish.

The empty `.nojekyll` file in the repository root is required. Without it GitHub Pages can convert `.md` files and the app would not get the raw SKILL.md.

## Repository layout

```
.nojekyll
README.md
skills/
  _template/
    SKILL.md
  web-search/
    SKILL.md
    scripts/index.html
  anonymous-search/
    SKILL.md
    scripts/index.html
  web-scrape/
    SKILL.md
    scripts/index.html
```

## Adding a new skill

1. Copy `skills/_template` to `skills/your-skill-name`. Use lowercase letters and hyphens, and make the folder name the same as the `name` in SKILL.md.
2. Edit `SKILL.md`. The description decides when the model uses the skill, so keep it short and include the trigger words.
3. For a JavaScript skill, add `scripts/index.html` and define `window['ai_edge_gallery_get_result'] = async (data) => { ... }`. Return a JSON string such as `{"result": "text for the model"}`.
4. Add a row to the Skills table above.
5. Commit and push. The Pages link for the new skill is `https://everyusernameistakenincludingthisone.github.io/skills-for-gemma/skills/your-skill-name`.

## Notes on the search and scrape skills

- They rely on free public CORS proxies (allorigins, corsproxy, codetabs) and the free reader at r.jina.ai. These services can be slow or rate limited, in which case the skill reports that the search failed instead of guessing.
- Anonymous search hides your IP from the search engine, but the proxy can still see the query. It is not the same as using Tor.
- If a search engine changes its page layout, its parser in `scripts/index.html` may need updating. The skill falls through to the next engine when one returns nothing.
- Small models sometimes skip a skill. If that happens, name it in your message, for example "use web-search to find ...".
