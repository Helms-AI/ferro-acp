# Ferro ACP

Clean-room, 100% pure-Ferro, zero-vtable Agent Client Protocol (ACP) JSON-RPC 2.0 NDJSON transport library and CLI implementing `@ferro/acp-transport@1`.

## Architecture
- `src/protocol.ferro` — Canonical `@ferro/acp-transport@1` types (`DeliveryStatus`, `WireReceipt`, `AcpSessionRef`, `AcpUpdateKind`, `AcpObservation`, `AcpTurnResult`) and RFC 8259 JSON serializer.
- `src/framing.ferro` — JSON-RPC 2.0 NDJSON framing (`initialize`, `session/new`, `session/prompt`, `session/cancel`, `session/request_permission` deny, 10 MiB cap, malformed-JSON fail-closed parser).
- `src/transport.ferro` — Zero-vtable `AcpTransport` trait + `ScriptedAcpTransport`, `StdioProcessAcpTransport` (strict allowlisted ACP executables: `opencode`, `claude-agent-acp`, `codex-acp`), and `CliJsonFallbackTransport` (`claude`, `codex`, `gemini`).
- `src/tck.ferro` — Executable `run_acp_transport_tck<T: AcpTransport>`.
- `src/main.ferro` — Native CLI: `ferro-acp prompt --harness <id> --text "..." [--mode scripted|stdio|cli-json] [--json]`.

## Quickstart
```sh
ferro check --json .
ferro test .
ferro build src -o target/release/ferro-acp
target/release/ferro-acp prompt --harness opencode --text "hello" --mode scripted --json
```
