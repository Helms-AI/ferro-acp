# Send your first prompt

Start with a made-up reply, then ask a real agent.

## Try it without an agent

```sh
ferro-acp prompt --mode scripted --text "hello"
```

```text
Ferro ACP ready: all checks green.
```

This reply is fixed. It is the same whatever you ask, so you can test your own code without an account or a network.

## Ask Codex

Codex wants to run inside a Git folder, so go to one of your projects first.

```sh
ferro-acp prompt --mode cli-json --harness codex --text "Reply with exactly these three words: steel is ready"
```

```text
steel is ready
```

## Ask Claude Code

Only the name changes:

```sh
ferro-acp prompt --mode cli-json --harness claude --text "Reply with exactly these three words: steel is ready"
```

```text
steel is ready
```

## Get the whole answer

Add `--json` to get the text together with its receipt. [Read the answer](answer) explains each field.

```sh
ferro-acp prompt --mode scripted --text "hello" --json
```

## If it fails

The message starts with `ferro-acp:` and the exit code is 1. Look it up in [Error messages](errors).
