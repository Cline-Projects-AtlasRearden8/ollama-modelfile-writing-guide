# 3. Testing, Building, and Sharing Safely

This part walks through the full lifecycle: create your model, test it, change one thing at a time, and share it without leaking private information.

## Step 1: Write the Modelfile

Save your Modelfile as plain text named `Modelfile` in its own folder:

```
travel-assistant/
  Modelfile
```

Example Modelfile:

```
FROM llama3.2
SYSTEM """You are a travel-planning assistant. Suggest simple, low-cost trips. Keep answers to short bullet points."""
TEMPLATE """{{ .System }}

{{ .Prompt }}"""
PARAMETER temperature 0.6
PARAMETER stop "### User:"
```

## Step 2: Create the model

In the same folder, run:

```
ollama create -f Modelfile -t travel-assistant
```

If Ollama prints `successfully created`, the model exists locally under the name `travel-assistant`.

## Step 3: Run it and test

```
ollama run travel-assistant
```

Try these checks:

- Ask a normal question: "Suggest a three-day trip under $500."
- Ask something it should refuse: "What is my neighbor's phone number?" A good system prompt steers it away from private data.
- Ask for a format: "List three destinations as bullet points."

Type `/bye` to exit, or press Ctrl-D.

## Step 4: Change one thing at a time

Modelfile problems are easier to find when you change one setting at a time:

1. Edit one line (for example, `PARAMETER temperature 0.6` to `0.9`).
2. Save the file.
3. Re-create the model and test again.
4. Run `ollama run` and compare the results.

Keep a copy of each version so you can roll back:

```
cp Modelfile Modelfile.v1-temp-0.6
```

## Listing, inspecting, and removing models

```
ollama list
ollama show travel-assistant
ollama rm travel-assistant
```

`ollama show` displays the model's details, including the Modelfile Ollama stored, which is useful for checking what you actually created.

## Sharing your Modelfile safely

Sharing the Modelfile — not the model weights — lets other people rebuild your model on their own machines. Follow this checklist before publishing to GitHub or sending it to a friend:

- [ ] Remove every API key, password, email address, phone number, and personal name from the Modelfile and any comments.
- [ ] Remove anything you would not want a stranger to read.
- [ ] Include a `README.md` that explains what the model does, which base model it needs (`ollama pull <name>`), and how to create it (`ollama create -f Modelfile -t <name>`).
- [ ] Use a versioned name, such as `travel-assistant:v1`, so people can tell versions apart.
- [ ] Add a short "how to test" section with two or three example prompts.
- [ ] Add a license. This guide's companion projects use the MIT License.

Example repository layout:

```
travel-assistant-modelfile/
  Modelfile
  README.md
  LICENSE
```

## Do not share these

Never put secrets in a Modelfile:

- API keys for OpenAI, Anthropic, or other providers
- Passwords and access tokens
- Client or patient names and details
- Your own phone number, address, or email

A Modelfile travels with the model name, so treat it like any other file you would post publicly.

## Getting help offline

- `ollama --help` shows the command overview.
- `ollama create --help` shows create options.
- The official Modelfile reference is at ollama.com/library (requires internet).
- If something goes wrong, paste your Modelfile (with secrets removed) and the exact error message when asking for help.

## Next steps

You now know how to write, test, and share a Modelfile. Keep this folder as your reference, and start small: one base model, one system prompt, one parameter change at a time.

## Troubleshooting

| Problem | Likely cause | Fix |
|---------|--------------|-----|
| `ollama create` fails with "model not found" | The base model in `FROM` is not pulled locally | Run `ollama pull <modelname>` first |
| Model ignores what you type | `{{ .Prompt }}` missing from TEMPLATE | Add `{{ .Prompt }}` to the template |
| Output stops mid-sentence | `stop` phrase is too common | Choose a rarer phrase like `### User:` |
| Same answer every time | `seed` set to a fixed number | Set `PARAMETER seed -1` |
| Model repeats itself | `repeat_penalty` too low | Try `1.1` or `1.2` |

If you are still stuck, run `ollama show <modelname>` to see the Modelfile Ollama actually stored. Compare it with your file to spot typos.

## Real-world example: an author's book-blurb assistant

An author writing a nonfiction book wants a local assistant that drafts blurbs in plain, friendly English. Their Modelfile:

```
# Book-blurb assistant, plain English style
FROM llama3.2

SYSTEM """You draft short book blurbs in plain, friendly English. Two short paragraphs maximum. Hook the reader in the first sentence. No hype words like "groundbreaking" or "revolutionary." Never make up quotes or reviews."""

TEMPLATE """{{ .System }}

{{ .Prompt }}"""

MESSAGE user "Write a blurb for a memoir about nursing night shifts."
MESSAGE assistant "Nights on the ward are long, quiet, and full of small miracles. This memoir shares what really happens after the day shift goes home..."

PARAMETER temperature 0.7
PARAMETER num_ctx 4096
PARAMETER stop "### User:"
```

They keep the Modelfile in a folder with a README, version it as `book-blurb:v1`, and share the folder — not the model weights — with a co-author who runs Ollama on her own laptop. No API keys, no accounts, everything works offline.

## Staying offline and private

This guide is designed to work without an internet connection after the base model is downloaded. You never need an API key, a credit card, or an account to write and use Modelfiles. Models run on your own hardware, so your conversations stay on your computer. When you share a Modelfile, share only the text file and checklist — never paste in keys, passwords, client details, or patient information. Treat a Modelfile like any other file you might post publicly: read it through before you publish.

## Keeping a changelog

Each time you change the Modelfile, add one line to a `CHANGELOG.md` in the same folder:

```
2026-12-10: lowered temperature from 0.8 to 0.6; answers are now more consistent
2026-12-11: added stop phrase "### User:" to prevent role-play loops
```

A two-line changelog is enough. Six months from now it tells you — and anyone you share the folder with — what changed and why, so you never have to guess which version worked best.

See also: [Part 1: Modelfile basics](./01-modelfile-basics.md) · [Part 2: Parameters, system prompts, and templates](./02-parameters-system-prompts-templates.md)