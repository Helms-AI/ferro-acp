# Use it in a Ferro app

Add four files, write one function, and change agents without changing it.

## Add the library

Run this in the folder that holds your app’s `src`:

```sh
mkdir -p src/acp && curl -fsSL https://github.com/Helms-AI/ferro-acp/archive/refs/tags/v0.1.0.tar.gz | tar -xz --strip-components=2 -C src/acp ferro-acp-0.1.0/src/protocol.ferro ferro-acp-0.1.0/src/framing.ferro ferro-acp-0.1.0/src/transport.ferro ferro-acp-0.1.0/src/tck.ferro
```

It leaves out `main.ferro`, because your app has its own. Your package needs the `.Env`, `.Fs`, `.Process` and `.Stdio` capabilities.

## Ask, whoever answers

`ask` takes any transport. Only `main` knows which one it is.

```ferro
namespace app;

fn ask<T: acp.AcpTransport>(mut agent: T, name: str, prompt: str) -> Result<str, str> {
    let session: acp.AcpSessionRef = match agent.open_session(name, ".") {
        .Ok(s) => s,
        .Err(reason) => { return Result<str, str>.Err(reason) },
    }
    let answer: Result<acp.AcpTurnResult, str> = agent.send_prompt(session, "question-1", prompt)
    agent.close_session(session)
    match answer {
        .Ok(turn) => Result<str, str>.Ok(turn.combined_text),
        .Err(reason) => Result<str, str>.Err(reason),
    }
}

pub fn main() -> u8 {
    let agent: acp.ScriptedAcpTransport = acp.ScriptedAcpTransport.default_demo()
    match ask(agent, "claude", "What does this folder hold?") {
        .Ok(text) => { std.sys.Stdio.write_out("${text}\n"); 0u8 },
        .Err(reason) => { std.sys.Stdio.write_err("${reason}\n"); 1u8 },
    }
}
```

It prints `Ferro ACP ready: all checks green.`

## Change to a real agent

Replace the first line of `main`:

```ferro
    let agent: acp.CliJsonFallbackTransport = acp.CliJsonFallbackTransport.new("claude", 20u32)
```

The number is a time limit in seconds. Version 0.1.0 [doesn’t apply it](limits#it-waits-as-long-as-the-agent-does).

## Test the sad path

One scripted reply asks for permission to delete files. Use it to check that your app copes with a refusal:

```ferro
namespace app;

pub fn main() -> u8 {
    let agent: acp.ScriptedAcpTransport = acp.ScriptedAcpTransport.with_permission_request()
    let session: acp.AcpSessionRef = match agent.open_session("opencode", ".") {
        .Ok(s) => s,
        .Err(_) => { return 1u8 },
    }
    match agent.send_prompt(session, "question-1", "Clean up") {
        .Ok(_) => { std.sys.Stdio.write_out("It went ahead.\n"); 1u8 },
        .Err(reason) => { std.sys.Stdio.write_out("${reason}\n"); 0u8 },
    }
}
```

It prints `acp: permission request rejected fail-closed`.

## See what was sent

A scripted transport keeps every line it would have sent in `sent_frames`. So a test can check your prompt without an agent.
