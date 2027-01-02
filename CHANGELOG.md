# Changelog

All notable changes to `ferro-acp` are documented in this file.

## [Unreleased]

## [0.2.0] - 2027-01-02

### Added
- The plugin runs on Linux (Intel and ARM) as well as macOS. Its launcher already promised this, but only the Mac program was included.

### Changed
- `ferro-kit` builds and checks every platform from `ferro.product.json`.

## [0.1.0] - 2026-12-28

### Added
- Canonical `@ferro/acp-transport@1` protocol model (`src/protocol.ferro`): `DeliveryStatus`, `WireReceipt` provenance, `AcpSessionRef`, `AcpUpdateKind`, `AcpObservation`, `AcpTurnResult`, and RFC 8259 JSON serializer.
- JSON-RPC 2.0 NDJSON framing (`src/framing.ferro`) with strict 10 MiB frame cap (`ACP_MAX_FRAME_BYTES`), `initialize` / `session/new` / `session/prompt` / `session/cancel` / permission-deny encoders, and fail-closed frame parser.
- Zero-vtable `AcpTransport` trait and 3 swappable providers (`src/transport.ferro`): `ScriptedAcpTransport`, `StdioProcessAcpTransport` (strict executable allowlist + bounded timeout), and `CliJsonFallbackTransport` (`claude -p --output-format json`, `codex exec --json`).
- Executable `@ferro/acp-transport@1` TCK (`src/tck.ferro`) and CLI binary `ferro-acp prompt --harness <id> --text "..." [--json]` (`src/main.ferro`).
- Strict TDD suite (`tests/acp_tests.ferro`) and macOS CI workflow using Ferro v0.2.0.
