# Write your own transport

Carry prompts your own way, and prove that it behaves like the others.

## Four functions

A transport has a name, opens a session, sends a prompt and closes the session. This one answers with your own words:

```ferro
namespace app;

pub struct EchoTransport { pub turns: u64 }

impl acp.AcpTransport for EchoTransport {
    fn transport_id(self) -> str { "echo" }

    fn open_session(mut self, harness_id: str, cwd: str) -> Result<acp.AcpSessionRef, str> {
        let _ = cwd
        Result<acp.AcpSessionRef, str>.Ok(acp.AcpSessionRef { harness_id: harness_id, session_id: "echo-1" })
    }

    fn send_prompt(mut self, sess: acp.AcpSessionRef, op_id: str, prompt: str) -> Result<acp.AcpTurnResult, str> {
        if prompt.trim().len() == 0u64 {
            return Result<acp.AcpTurnResult, str>.Err("echo: empty prompt")
        }
        self.turns = self.turns + 1u64
        let seen: Vec<acp.AcpObservation> = Vec.new()
        seen.push(acp.AcpObservation {
            session_id: sess.session_id,
            seq: 1u64,
            kind: acp.AcpUpdateKind.AgentMessageChunk,
            text: prompt,
            raw_json: prompt,
        })
        Result<acp.AcpTurnResult, str>.Ok(acp.AcpTurnResult {
            receipt: acp.WireReceipt {
                operation_id: op_id,
                rpc_id_json: "1",
                method: "echo",
                status: acp.DeliveryStatus.Delivered,
                raw_frame: prompt,
            },
            observations: seen,
            combined_text: prompt,
        })
    }

    fn close_session(mut self, sess: acp.AcpSessionRef) { let _ = sess }
}

pub fn main() -> u8 {
    let echo: EchoTransport = EchoTransport { turns: 0u64 }
    let report: acp.AcpTckReport = acp.run_acp_transport_tck(mut echo)
    let i: u64 = 0u64
    while i < report.checks.len() {
        let mark: str = if report.checks[i].passed { "pass" } else { "FAIL" }
        let name: str = report.checks[i].name
        std.sys.Stdio.write_out("${mark}  ${name}\n")
        i = i + 1u64
    }
    if report.ok { 0u8 } else { 1u8 }
}
```

[Add the library](in-your-app#add-the-library) first. Then it prints:

```text
pass  transport_id_non_empty
pass  open_session_ok
pass  rejects_empty_prompt
pass  prompt_observations_non_empty
pass  wire_receipt_provenance
```

## What the five checks want

1. The transport has a name.
2. Opening a session gives a session name.
3. An empty prompt is refused.
4. A prompt gives some text, and at least one piece.
5. The receipt carries the name you gave the question, a message number and the agent’s last message.

The check sends a real prompt, “Return status”. With a real agent, it uses your account.

## Be strict

- Return an error when you aren’t sure. Don’t return an empty answer.
- Never put a prompt into a shell command.
- Refuse a request for permission, or ask the person.
