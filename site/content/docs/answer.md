# Read the answer

Every transport gives you the text, a receipt, and the pieces it arrived in.

![The home page: Claude is chosen, its cable glows, and the screen shows the text “steel is ready”, the status “delivered” and the method “cli/claude”.](../../shots/line.avif)

```sh
ferro-acp prompt --mode scripted --text "hello" --json
```

It prints one line. Here it is with line breaks:

```json
{
  "schema_version": 1,
  "contract_id": "@ferro/acp-transport@1",
  "receipt": {
    "operation_id": "cli-op-1",
    "rpc_id_json": "3",
    "method": "session/prompt",
    "status": "delivered",
    "raw_frame": "{\"jsonrpc\":\"2.0\",\"id\":3,\"result\":{\"stopReason\":\"end_turn\"}}"
  },
  "combined_text": "Ferro ACP ready: all checks green.",
  "observations": [
    {
      "session_id": "sess-scripted-01",
      "seq": 1,
      "kind": "agent_message_chunk",
      "text": "Ferro ACP ready: "
    },
    {
      "session_id": "sess-scripted-01",
      "seq": 2,
      "kind": "agent_message_chunk",
      "text": "all checks green."
    }
  ]
}
```

## The text

`combined_text` is the whole reply, with the pieces joined. Most apps need only this.

To get just the text in a script, use [jq](https://jqlang.org):

```sh
ferro-acp prompt --mode scripted --text "hello" --json | jq -r .combined_text
```

## The receipt

The receipt shows that the agent answered this prompt, and not another one.

| Field | What it holds |
|---|---|
| `operation_id` | Your own name for the question. The command always uses `cli-op-1`. In an app, you choose it. |
| `rpc_id_json` | The number of the message that was answered. |
| `method` | How it was sent: `session/prompt`, `cli/claude` or `cli/codex`. |
| `status` | `delivered` when there is an answer. |
| `raw_frame` | The last message from the agent, exactly as it came. |

The agent’s own numbers are in `raw_frame`. Codex, for example, puts its token count there.

## The pieces

`observations` lists each message in order.

| `kind` | What it is |
|---|---|
| `agent_message_chunk` | Part of the reply. Only these go into `combined_text`. |
| `agent_thought_chunk` | The agent thinking aloud. |
| `tool_call` | The agent using a tool, or news about it. |
| `unknown` | Something this version has no name for. |

In `cli-json` mode every piece is an `agent_message_chunk`.

## When it fails

```json
{"schema_version":1,"ok":false,"error":"missing --text <prompt>"}
```

Look for `error` first. A good answer has no `ok` field.
