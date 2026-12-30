---
description: "Repository scope, fail-closed ACP framing, and verification gates for Helms-AI/ferro-acp."
mode: always
priority: 70
---

# Repo Scope: `Helms-AI/ferro-acp` (`@ferro/acp-transport@1`)

- **Owns:** Pure-Ferro Agent Client Protocol JSON-RPC 2.0 NDJSON framing (`10 MiB` cap), `WireReceipt` provenance, `AcpTransport` providers (`ScriptedAcpTransport`, allowlisted `StdioProcessAcpTransport`, `CliJsonFallbackTransport`), TCK, and `ferro-acp` CLI.
- **Excludes:** Zero harness discovery logic (consume `Helms-AI/ferro-harness-detection`) and zero shell injection (strict executable allowlist, fail-closed permission denial).
- **Verification:** `ferro check --json .`, `ferro test .`, GitFlow `main`/`develop` SemVer lockstep, and `node .rules/sync.mjs --check`.
