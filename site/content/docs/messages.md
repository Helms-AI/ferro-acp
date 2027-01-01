# The messages on the tape

What your app and an agent say to each other, line by line.

The Agent Client Protocol sends JSON, one message to a line. Ferro ACP writes the lines marked “App”. The agent writes the others. These are all the lines of the scripted reply.

![The end of the tape on the home page: the agent starts to reply, goes on, and is done.](../../shots/tape.avif)

## 1. Say hello

App:

```json
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":1,"clientInfo":{"name":"ferro-acp","version":"0.1.0"},"clientCapabilities":{}}}
```

Agent:

```json
{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":1,"agentInfo":{"name":"opencode-acp","version":"1.0.0"}}}
```

The `id` joins a reply to its question.

## 2. Open a session

App:

```json
{"jsonrpc":"2.0","id":2,"method":"session/new","params":{"cwd":".","mcpServers":[]}}
```

Agent:

```json
{"jsonrpc":"2.0","id":2,"result":{"sessionId":"sess-scripted-01"}}
```

## 3. Ask

App:

```json
{"jsonrpc":"2.0","id":3,"method":"session/prompt","params":{"sessionId":"sess-scripted-01","prompt":[{"type":"text","text":"Is the steel ready?"}]}}
```

## 4. Read the reply

The reply comes in pieces. They have no `id`, because they answer nothing yet:

```json
{"jsonrpc":"2.0","method":"session/update","params":{"sessionId":"sess-scripted-01","update":{"sessionUpdate":"agent_message_chunk","content":{"type":"text","text":"Ferro ACP ready: "}}}}
```

```json
{"jsonrpc":"2.0","method":"session/update","params":{"sessionId":"sess-scripted-01","update":{"sessionUpdate":"agent_message_chunk","content":{"type":"text","text":"all checks green."}}}}
```

Then the agent answers message 3, and the turn is over:

```json
{"jsonrpc":"2.0","id":3,"result":{"stopReason":"end_turn"}}
```

That last line becomes the [receipt](answer#the-receipt). Without it there is no answer, only an error.

## 5. Close

App:

```json
{"jsonrpc":"2.0","method":"session/cancel","params":{"sessionId":"sess-scripted-01"}}
```

## Write the lines yourself

The library has a function for each line: `acp_encode_initialize`, `acp_encode_session_new`, `acp_encode_session_prompt`, `acp_encode_session_cancel` and `acp_encode_permission_deny`. `acp_parse_frame` reads one line. The full format is in the [protocol’s own documentation](https://agentclientprotocol.com/protocol/overview).
