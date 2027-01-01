# Commands and options

There is one command, `prompt`.

```text
ferro-acp prompt --harness <id> --text <prompt> [--mode scripted|stdio|cli-json] [--cwd <dir>] [--json] [--version]
```

## Options

| Option | What it does | If you leave it out |
|---|---|---|
| `--text` | The prompt. | It stops with an error. |
| `--harness` | The program to run, by name or by path. | `opencode` |
| `--mode` | [How to send it](transports): `scripted`, `cli-json` or `stdio`. | `stdio` |
| `--cwd` | The folder to work in, for `stdio` only. | The current folder |
| `--json` | Prints the whole [answer](answer) as one line of JSON. | It prints the text only. |
| `--version`, `-V` | Prints the version. | |
| `--help`, `-h` | Prints the line above. | |

## Exit codes

| Code | Meaning |
|---|---|
| 0 | It got an answer. |
| 1 | It didn’t. The reason is on standard error, or in `error` with `--json`. |

An agent’s own error can arrive as an answer, with code 0. See [Known limits](limits#an-agent-s-error-can-look-like-an-answer).

## Check your spelling

Version 0.1.0 doesn’t tell you about a word it doesn’t know:

- An unknown option is skipped.
- An unknown mode, such as `--mode cli`, is treated as `stdio`.
- The word `prompt` itself is optional, and so is its spelling.
