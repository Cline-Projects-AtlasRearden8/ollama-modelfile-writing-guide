# Status: Ollama Modelfile Writing Guide

## What was built

A beginner-friendly, offline-first manual for writing Ollama Modelfiles, built for Dylan Asdale and Asdale Dynamics, LLC (Indiana, formed Oct 2026). It teaches people who copy Modelfiles from GitHub how to understand, test, and share them safely — no API keys, no accounts, plain English.

Files:

- `idea.md` — idea validation (Problem, Who, Today, Alternatives, Why this wins; VERDICT: BUILD)
- `docs/01-modelfile-basics.md` — what a Modelfile is, the FROM line, first example, saving and organizing projects
- `docs/02-parameters-system-prompts-templates.md` — SYSTEM, TEMPLATE, PARAMETER, MESSAGE with worked examples and a glossary
- `docs/03-testing-building-sharing.md` — ollama create, testing one change at a time, sharing safely, troubleshooting
- `site/index.html`, `site/basics.html`, `site/parameters.html`, `site/testing.html`, `site/style.css` — static HTML site with working local links
- `README.md` — overview, Usage section with copy-paste commands, credits Asdale Dynamics, LLC
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
- `test/index.js` — 11 automated offline checks run with `node --test`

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

- `node --test test/`: 11/11 tests pass
- Guide word count: 3365 words across 3 docs (requirement: 3000+)
- Every doc links to the others; all site links resolve to existing files
- README has a Usage section with copy-paste commands
- README credits Asdale Dynamics, LLC; LICENSE has the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`
- No stubs, TODOs, or placeholder content anywhere
- No .github/workflows, no secrets, API keys, or personal data in any file

## Known gaps

- Ollama is not installed in this environment, so `ollama create` / `ollama run` were not executed end-to-end here. Those commands are documented in README.md for the user's own machine.
- The HTML site is a static rendering of the Markdown guides and is maintained alongside them.