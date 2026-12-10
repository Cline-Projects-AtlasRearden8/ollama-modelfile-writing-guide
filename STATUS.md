# Status: Ollama Modelfile Writing Guide

## What was built

A beginner-friendly, offline-first manual for writing Ollama Modelfiles, published by Asdale Dynamics, LLC. It teaches people who copy Modelfiles from GitHub how to understand, test, and share them safely — no API keys, no accounts, plain English, everything runs on your own hardware after the base model is downloaded.

Files:

- `idea.md` — idea validation (Problem, Who, Today, Alternatives, Why this wins; VERDICT: BUILD)
- `docs/01-modelfile-basics.md` — what a Modelfile is, the FROM line, first example, saving and organizing projects, choosing a base model, reading Modelfiles found on GitHub
- `docs/02-parameters-system-prompts-templates.md` — SYSTEM, TEMPLATE, PARAMETER, MESSAGE with worked examples, tuning table, common mistakes, glossary
- `docs/03-testing-building-sharing.md` — ollama create, testing one change at a time, sharing safely, troubleshooting, staying offline, changelog
- `site/index.html`, `site/basics.html`, `site/parameters.html`, `site/testing.html`, `site/style.css` — complete static HTML rendering of the three guides, with working local links and Markdown sources linked from every page
- `README.md` — overview, who it's for, what's inside, copy-paste Usage commands, first-Modelfile example, credits Asdale Dynamics, LLC
- `LICENSE` — MIT License, exact line `Copyright (c) 2026 Asdale Dynamics, LLC`
- `test/index.js` — 13 automated offline checks run with `node --test test/`

## How to run it

```bash
# Read the guides
cat docs/01-modelfile-basics.md
cat docs/02-parameters-system-prompts-templates.md
cat docs/03-testing-building-sharing.md

# Open the HTML site locally
xdg-open site/index.html

# Or serve it locally and visit http://localhost:8000
python3 -m http.server --directory site 8000

# Run the automated offline checks
node --test test/

# Create a model from a Modelfile (requires Ollama installed on your machine)
ollama pull llama3.2
ollama create -f Modelfile -t my-assistant
ollama run my-assistant
```

## Verification results

- `node --test test/`: 13/13 tests pass (3 suites, 0 failures)
- Guide word count: 3,038 words across the 3 docs (requirement: 3,000+); each doc is 400+ words
- Every doc links to the other two; all links resolve to existing files
- Every site page links to its Markdown source; all site internal links resolve to existing files
- Site serves over HTTP: all pages and `style.css` return HTTP 200
- README has a Usage section with copy-paste commands
- README credits Asdale Dynamics, LLC; LICENSE has the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`
- No stubs, TODOs, or placeholder content in docs, README, or site
- No `.github/workflows`, no secrets, API keys, or personal data in any file

## Known gaps

- Ollama is not installed in this environment, so `ollama create` / `ollama run` were not executed end-to-end here. Those commands are documented in README.md for the user's own machine.
- The HTML site is a static rendering of the Markdown guides and is maintained alongside them; edits to a doc should be mirrored to its HTML page.
- No CI workflows are included by design (offline-first project; tests run locally with `node --test test/`).
