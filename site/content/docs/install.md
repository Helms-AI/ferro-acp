# Install Ferro ACP

One 68 KB program for a Mac with Apple silicon.

## Install it

```sh
mkdir -p ~/.local/bin && curl -fsSL https://raw.githubusercontent.com/Helms-AI/ferro-marketplace/v0.141.0/plugins/ferro-acp/runtime/ferro-acp-macos-arm64 -o ~/.local/bin/ferro-acp && chmod +x ~/.local/bin/ferro-acp && ~/.local/bin/ferro-acp --version
```

It prints `ferro-acp 0.1.0 (@ferro/acp-transport@1)`.

If your shell can’t find `ferro-acp` afterwards, add the folder to your `PATH`:

```sh
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc && source ~/.zshrc
```

## What you need

- **For a first try:** nothing else. The [scripted reply](first-prompt) needs no agent and no network.
- **For a real answer:** Claude Code or Codex CLI, installed and signed in. Ferro ACP uses your own account with them, and they charge as usual.

## Build it yourself

You need [Ferro](https://github.com/Helms-AI/ferro) 0.2.0 or later.

```sh
git clone https://github.com/Helms-AI/ferro-acp.git && cd ferro-acp && ferro build src -o ferro-acp && ./ferro-acp --version
```

To run its own tests as well, use `ferro test .` in that folder. They also need Node.js.

## Remove it

```sh
rm ~/.local/bin/ferro-acp
```

It keeps no settings and no history, so nothing else is left.
