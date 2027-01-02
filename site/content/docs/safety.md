# What it refuses

Ferro ACP stops when something isn’t right. It doesn’t guess.

## It runs only programs it knows

| Mode | Programs |
|---|---|
| `cli-json` | `claude`, `codex`, `gemini`, `goose` |
| `stdio` | `opencode`, `claude-agent-acp`, `codex-acp` |

Anything else is refused before it starts:

```sh
ferro-acp prompt --harness bash --text "hello"
```

```text
ferro-acp: acp: executable rejected by strict allowlist
```

It looks at the last part of a path. So `/opt/homebrew/bin/claude` is fine, and so is any other program that is named `claude`. It doesn’t check who made it.

A path may hold only letters, digits and `-`, `.`, `/`, `_` and `=`. So a path with a space or a quote is refused too.

## It never says yes for you

An agent can ask for permission, for example to delete a file. In `stdio` mode Ferro ACP stops with an error when that happens.

In `cli-json` mode the agent follows its own settings. Ferro ACP adds no option that widens or narrows them. So check what you have already allowed in Claude Code or Codex.

## It keeps your prompt off the command line

Other programs can see command lines. Your prompt goes through a file to the agent’s standard input instead.

**That file is in `/tmp`, and other accounts on the same computer can read it while the agent works.** It is deleted when the agent finishes. Don’t send secrets from a computer that you share.

## It limits what it reads

One message can be up to 10 MiB. A longer one is refused, and so is a line that isn’t a message in this protocol.

## What leaves your computer

Ferro ACP itself opens no network connection. The agent that you choose does, under its own terms.
