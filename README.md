# Ollama Modelfile Writing Guide

A beginner-friendly, offline-first manual for writing Ollama Modelfiles: model parameters, system prompts, templates, testing changes, and sharing models safely. No API keys required. Published by **Asdale Dynamics, LLC**.

## Who this is for

This guide is for people who run Ollama on their own computers and copy Modelfiles from GitHub — healthcare workers, authors, small-business owners, and anyone who wants to understand what they are running instead of hoping it works.

## What is inside

- [docs/01-modelfile-basics.md](docs/01-modelfile-basics.md) — what a Modelfile is, the `FROM` line, and your first example
- [docs/02-parameters-system-prompts-templates.md](docs/02-parameters-system-prompts-templates.md) — `SYSTEM`, `TEMPLATE`, `PARAMETER`, and `MESSAGE`
- [docs/03-testing-building-sharing.md](docs/03-testing-building-sharing.md) — `ollama create`, testing changes, and sharing safely
- [site/](site/) — static HTML version of this guide for offline browsing

## Usage

```bash
# Read the beginner guides (Markdown)
cat docs/01-modelfile-basics.md
cat docs/02-parameters-system-prompts-templates.md
cat docs/03-testing-building-sharing.md

# Open the HTML site in your default browser
xdg-open site/index.html

# Or serve it locally and visit http://localhost:8000
python3 -m http.server --directory site 8000

# Run the automated offline checks
node --test test/

# Create a model from a Modelfile (requires Ollama installed)
ollama pull llama3.2
ollama create -f Modelfile -t my-assistant
ollama run my-assistant
```

## Example: your first Modelfile

Save this as `Modelfile`:

```
FROM llama3.2
SYSTEM """You are a helpful assistant. Keep answers short."""
TEMPLATE """{{ .System }}

{{ .Prompt }}"""
PARAMETER temperature 0.7
```

Then:

```bash
ollama pull llama3.2
ollama create -f Modelfile -t my-assistant
ollama run my-assistant
```

## About

Written and published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides. Plain English, step by step, never condescending.

## License

[MIT License](LICENSE). Copyright (c) 2026 Asdale Dynamics, LLC.