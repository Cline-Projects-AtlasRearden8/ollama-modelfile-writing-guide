# 2. Parameters, System Prompts, and Templates

Part 1 showed you a complete Modelfile. This part goes deeper into the three directives that do most of the work: `SYSTEM`, `TEMPLATE`, and `PARAMETER`. It also introduces `MESSAGE` for built-in example conversations. Every directive below is shown with a real, copy-paste example.

## SYSTEM: the model's standing instructions

The `SYSTEM` block is the system prompt. It tells the model who to be and how to behave for every message in the conversation. Write it in plain English, as if giving instructions to a smart but literal assistant.

```
SYSTEM """You are a helpful assistant for a small business. Answer in short paragraphs. If you do not know an answer, say so instead of making one up. Never ask for personal information like passwords or Social Security numbers."""
```

Tips for writing a good system prompt:

- Be specific about tone and length.
- State what not to do, not just what to do.
- Keep it short enough to reread in ten seconds. Long system prompts are easy to forget and harder to debug.
- Review it after each test run and tighten the wording.

## TEMPLATE: how messages are assembled

The `TEMPLATE` controls how Ollama puts together the system prompt, your message, and the model's previous answers before sending them to the model. The most important marker is `{{ .Prompt }}`, which inserts whatever you type.

A minimal template:

```
TEMPLATE """{{ .System }}

{{ .Prompt }}"""
```

Here `{{ .System }}` inserts the `SYSTEM` block, and `{{ .Prompt }}` inserts your message.

Common markers:

| Marker | What it inserts |
|--------|-----------------|
| `{{ .System }}` | The SYSTEM block |
| `{{ .Prompt }}` | Your message |
| `{{ .First }}` | The first message of the conversation |
| `{{ .Response }}` | The model's previous answer |

A beginner-friendly template that keeps system instructions and your message together:

```
TEMPLATE """System instructions:
{{ .System }}

Your message:
{{ .Prompt }}

Assistant:"""
```

Without `{{ .Prompt }}` (or MESSAGE lines, covered below), your typed message never reaches the model, so the model appears to ignore you.

## PARAMETER: dials that change how the model behaves

`PARAMETER` lines tune generation. Each takes a name and a value. These settings are saved in your Modelfile and applied locally on your machine — everything works offline once the base model is downloaded, with no API key needed. Common ones:

| Parameter | What it does | Beginner setting |
|-----------|--------------|------------------|
| `temperature` | Creativity and randomness. Lower is more predictable; higher is more imaginative. | `0.7` |
| `top_p` | Word-choice diversity. Use alongside temperature. | `0.9` |
| `top_k` | Limits the pool of next-word candidates. | `40` |
| `num_ctx` | How much text the model can remember at once (context window). | `4096` |
| `repeat_penalty` | Discourages repeating the same words or phrases. | `1.1` |
| `seed` | Makes results repeatable when set to a fixed number. `-1` means random. | `-1` |
| `num_predict` | Maximum number of words to generate. `-1` means no fixed limit. | `-1` |
| `stop` | Text that stops generation immediately. Can appear more than once. | `"### User:"` |

Example:

```
PARAMETER temperature 0.7
PARAMETER top_p 0.9
PARAMETER num_ctx 4096
PARAMETER repeat_penalty 1.1
PARAMETER seed -1
PARAMETER stop "### User:"
PARAMETER stop "### Assistant:"
```

## MESSAGE: built-in example conversations

`MESSAGE` lets you bake sample exchanges into the model so it learns a style from examples, not just instructions:

```
MESSAGE user "What are your hours?"
MESSAGE assistant "We are open Monday through Friday, 9 a.m. to 5 p.m."
MESSAGE user "Do you take credit cards?"
MESSAGE assistant "Yes, we accept Visa and MasterCard."
```

Use `MESSAGE` sparingly — three to five examples are enough to establish a tone.

## A complete Modelfile, part 2 style

Here is a complete Modelfile combining everything:

```
# Small-business assistant: friendly, concise, honest
FROM llama3.2

SYSTEM """You are a friendly assistant for a small business. Answer in short paragraphs. Be honest when you do not know something. Never ask for passwords or personal data."""

TEMPLATE """{{ .System }}

{{ .Prompt }}"""

MESSAGE user "What are your hours?"
MESSAGE assistant "We are open Monday through Friday, 9 a.m. to 5 p.m."

PARAMETER temperature 0.7
PARAMETER num_ctx 4096
PARAMETER repeat_penalty 1.1
PARAMETER stop "### User:"
PARAMETER stop "### Assistant:"
```

## Common beginner mistakes

- **Forgetting `{{ .Prompt }}`**: Your typed message never reaches the model, so it seems to ignore you.
- **Unmatched triple quotes**: Every `"""` needs a closing `"""`.
- **Using `stop` too broadly**: A stop word like `"the"` cuts off sentences mid-word. Choose phrases that only appear at the end of a turn, like `"### User:"`.
- **Setting `temperature` to 0**: Output becomes rigid and repetitive. `0.7` is a safer starting point.
- **Editing and forgetting what changed**: Change one setting at a time, test it, and keep a copy of the previous Modelfile (part 3 covers this).

With these directives you can write most Modelfiles. Part 3 walks through creating the model, testing changes, and sharing it safely.

## Working example: a creative writing assistant

Here is a Modelfile for an author who wants help brainstorming book blurbs:

```
# Book-blurb brainstormer
FROM llama3.2

SYSTEM """You help authors write short book blurbs. Write two or three short paragraphs. Hook the reader in the first sentence. Do not include spoilers. Keep the tone warm and exciting."""

TEMPLATE """{{ .System }}

{{ .Prompt }}"""

PARAMETER temperature 0.8
PARAMETER num_ctx 4096
PARAMETER repeat_penalty 1.1
PARAMETER stop "### User:"
```

Why `temperature 0.8` here? Brainstorming benefits from more variety, so the dial is nudged up from the default-friendly 0.7. The system prompt sets boundaries (no spoilers, warm tone) so the output stays useful.

## Parameter tuning: what happens when you change each dial

| Change | Effect |
|--------|--------|
| `temperature 0.3` | Very predictable, almost the same answer every time. Good for factual tasks. |
| `temperature 0.9` | More varied and imaginative. Good for brainstorming. Can ramble. |
| `num_ctx 2048` | Remembers less of the conversation. Faster on slow machines. |
| `num_ctx 8192` | Remembers much longer conversations. Slower and uses more memory. |
| `repeat_penalty 1.2` | Strongly discourages repetition. Can sound unnatural if set too high. |
| `seed 42` | Same input produces the same output every time. Useful for testing. |
| `seed -1` | Random results each time. The everyday choice. |

Change one dial at a time, re-create the model, and run the same three test questions each time. Write down what changed so you learn what each dial does for your base model.

## Glossary of Modelfile terms

- **Base model**: the existing Ollama model named in the `FROM` line. It provides the underlying knowledge and language skills.
- **Modelfile**: the text file with `FROM`, `SYSTEM`, `TEMPLATE`, `PARAMETER`, and `MESSAGE` lines that customizes a base model.
- **System prompt**: the `SYSTEM` block's standing instructions about who the model should be and how it should behave.
- **Template**: the `TEMPLATE` block that assembles your message and the system prompt before they are sent to the model.
- **Parameter**: a `PARAMETER` line that tunes behavior, such as temperature or context length.
- **Token**: a chunk of text (a word, part of a word, or punctuation) that the model reads or writes.
- **Context window (`num_ctx`)**: how many tokens the model can keep in mind at once.
- **Stop sequence**: text in a `PARAMETER stop` line that tells the model to stop generating immediately.
- **Tag**: the short name given with `-t`, such as `my-assistant:v1`, used to run the model later with `ollama run`.

See also: [Part 1: Modelfile basics](./01-modelfile-basics.md) · [Part 3: Testing, building, and sharing safely](./03-testing-building-sharing.md)