# Error messages

What each message means, and what to do.

## You can fix these

| Message | What to do |
|---|---|
| `missing --text <prompt>` | Add `--text` and a prompt. |
| `acp: executable rejected by strict allowlist` | For `claude` or `codex`, add `--mode cli-json`. Otherwise see [which programs it runs](safety#it-runs-only-programs-it-knows). |
| `acp-cli: binary rejected by strict allowlist` | This mode runs only `claude`, `codex`, `gemini` and `goose`. |
| `acp-cli: CLI invocation failed or unavailable` | The tool isn’t installed, or stopped without printing anything. Run it by itself to see why. Codex does this outside a Git folder. |
| `acp: stdio ACP server failed or unavailable` | The server isn’t installed, or stopped at once. |

## The agent said something unexpected

| Message | What happened |
|---|---|
| `acp: JSON-RPC error response` | The server refused a message. In version 0.1.0 this is often [the session](transports#stdio). Use `cli-json`. |
| `acp: missing session/prompt JSON-RPC reply` | The server stopped before it finished its answer. |
| `acp: permission request rejected fail-closed` | The agent asked to do something that needs your permission. Ferro ACP [always says no](safety#it-never-says-yes-for-you). |
| `acp: frame must be a JSON object` | The server printed something that isn’t a message. |
| `acp: missing or invalid jsonrpc 2.0 header` | It printed JSON, but not in this protocol. |
| `acp: empty or oversized frame (>10 MiB)` | One message was too long. |
| `acp-cli: no message text extracted from CLI JSON` | The tool ran, but its output held no reply. |

## See what the agent printed

Ferro ACP hides what an agent writes to standard error. To see it, run the agent’s own command:

```sh
echo "hello" | codex exec --json -
```

```sh
echo "hello" | claude -p --output-format json
```
