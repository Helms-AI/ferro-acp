# Three ways to send

A transport is the part that carries your prompt. You choose one, and the answer has the same shape.

| Mode | What it runs | Use it for |
|---|---|---|
| `scripted` | Nothing | Tests and demos |
| `cli-json` | Claude Code or Codex, once per prompt | Real answers |
| `stdio` | A server for the Agent Client Protocol | Servers that don’t check the session |

## scripted

It replays five recorded messages from memory. It reads them with the same code that reads a real server, so your test covers that code too.

## cli-json

It runs the agent’s own command line tool once, and turns what that prints into the common answer.

| `--harness` | What it runs | Checked with the real tool |
|---|---|---|
| `claude` | `claude -p --output-format json` | Yes |
| `codex` | `codex exec --json -` | Yes |
| `gemini` | `gemini -p --output-format json` | No |
| `goose` | `goose -p --output-format json` | No |

Your prompt goes to the tool’s standard input, not onto its command line. So quotes, `$` and backticks in a prompt are safe.

## stdio

The [Agent Client Protocol](https://agentclientprotocol.com) is a shared way for editors and apps to talk to coding agents. This mode starts an agent that speaks it, and writes three messages to it: hello, new session, and your prompt.

It can start `opencode acp`, `claude-agent-acp` and `codex-acp`.

**In version 0.1.0 this fails with servers that check the session.** It writes all three messages before it reads a reply. So it can’t use the session name that the server gives it, and sends one of its own. A server that follows the protocol refuses that name, and you get `acp: JSON-RPC error response`. Use `cli-json` for now.
