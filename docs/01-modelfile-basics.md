# 1. Modelfile Basics: What It Is and How to Read One

## What a Modelfile is

Think of an Ollama model as a cooked meal, and the Modelfile as the recipe card. The recipe card tells Ollama which starting model to use, how the model should behave, and how creative or careful it should be. When you run `ollama create`, Ollama reads your Modelfile and produces a new model you can run with `ollama run`.

You do not need to be a programmer to write a Modelfile. If you can open a text file, copy and paste, and save it, you can write one. This guide is written for beginners, and every example is copy-paste ready.

## The first line: FROM

Every Modelfile begins with a `FROM` line. It names the base model already installed in Ollama:

```
FROM llama3.2
```

Ollama looks for that model in your local library. If you have not downloaded it yet, `ollama create` will fail. Fix it by running `ollama pull llama3.2` first, then try again. You can base your model on any model you have pulled: `llama3.1:8b`, `phi4`, `qwen2.5:7b`, and so on.

## A complete example, line by line

Here is a complete Modelfile for a friendly, concise assistant:

```
# A friendly assistant that gives short answers
FROM llama3.2

SYSTEM """You are a helpful assistant. Be friendly. Keep answers to short paragraphs. Do not make up facts."""

TEMPLATE """{{ .System }}

{{ .Prompt }}"""

PARAMETER temperature 0.7
PARAMETER num_ctx 4096
PARAMETER stop "### User:"
```

Here is what each part does:

- Line 1 (`# ...`): A comment. Anything after `#` is ignored by Ollama. Use comments to note what the model is for and who it is for.
- Line 3 (`FROM llama3.2`): The base model. Every Modelfile needs one.
- Lines 5–6 (`SYSTEM ...`): The system prompt. This is the standing instruction that shapes the model's personality and rules for every conversation. The triple quotes (`"""`) let the prompt span several lines.
- Lines 8–10 (`TEMPLATE ...`): The template tells Ollama how to assemble your message and the system prompt before sending them to the model. `{{ .System }}` inserts the system prompt. `{{ .Prompt }}` inserts what you typed. Without `{{ .Prompt }}`, your messages would never reach the model.
- Lines 12–14 (`PARAMETER ...`): Dial settings. `temperature 0.7` controls creativity. `num_ctx 4096` sets how much text the model can keep in mind at once. `stop "### User:"` tells the model to stop generating when it sees that text, which stops it from role-playing both sides of a conversation.

That is all you need to read and write your first Modelfile. Next, part 2 covers parameters, system prompts, and templates in depth.

## Where to save your Modelfile

Save it as a plain text file named exactly `Modelfile` (capital M, no extension) in a folder for that project:

```
my-assistant/
  Modelfile
  README.md
```

`Modelfile` is the convention Ollama expects. You can experiment with other names, but then you must point to them explicitly with `-f`.

## How Ollama turns it into a model

In the same folder as your Modelfile, run:

```
ollama create -f Modelfile -t my-assistant
```

- `-f Modelfile` points Ollama at your recipe card.
- `-t my-assistant` gives the new model a short name.

On success, Ollama prints `successfully created`. Then run it:

```
ollama run my-assistant
```

## Quick checklist before you create

- [ ] The first non-comment line is `FROM <modelname>`.
- [ ] The base model is installed locally (`ollama list` shows it).
- [ ] `{{ .Prompt }}` appears in your TEMPLATE, or you use MESSAGE lines instead (covered in part 2).
- [ ] Triple quotes `"""` are opened and closed in pairs.
- [ ] The file is plain text, not a Word document or rich text.

## Choosing a base model

The `FROM` line is the most important decision in your Modelfile. The base model provides the raw abilities; your Modelfile shapes its manners. For beginners, good starting points include:

- `llama3.2` — small, fast, runs well on ordinary laptops. Good for simple assistants.
- `llama3.1:8b` — stronger reasoning and instruction following. A good choice if your computer has spare memory.
- `phi4` — compact but capable, a good choice for older hardware.

Run `ollama list` to see what is installed, and `ollama pull <name>` to add a new one. The download happens once; after that everything runs offline.

## Naming and organizing your projects

Give each project its own folder:

```
projects/
  travel-assistant/
    Modelfile
    README.md
  book-blurb-assistant/
    Modelfile
    README.md
```

Name the model something descriptive with `-t`, such as `travel-assistant` or `book-blurb:v1`. Versioned names (`:v1`, `:v2`) make it obvious which version is which when you run `ollama list` months later. Avoid spaces and special characters in model names; lowercase letters, numbers, hyphens, colons, and slashes work best.

Keep the Modelfile and a short README together in the folder. Six months from now, that README — "Base model: llama3.2. Create with: `ollama create -f Modelfile -t travel-assistant`" — is what reminds you how the model was built.

## Reading a Modelfile you found on GitHub

When you copy a Modelfile from GitHub, read it top to bottom before you run `ollama create`:

1. Check the `FROM` line. Do you have that base model? Run `ollama pull <name>` if not.
2. Check the `SYSTEM` block. Does it say what you want the model to do? Rewrite it in your own words if needed.
3. Check the `PARAMETER stop` lines. Make sure they are not cutting off sentences you need.
4. Look for secrets in comments. Remove any API keys, emails, or names before you use or share the file.
5. Create it with a test name first: `ollama create -f Modelfile -t test-copy`. Try it, then decide whether to keep it.

If a Modelfile has no `TEMPLATE` and no `SYSTEM`, it is just a renamed base model — safe to use, but not customized.

See also: [Part 2: Parameters, system prompts, and templates](./02-parameters-system-prompts-templates.md) and [Part 3: Testing, building, and sharing safely](./03-testing-building-sharing.md).