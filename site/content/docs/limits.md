# Known limits

What version 0.1.0 doesn’t do yet. Each of these was seen in a test.

## Servers that check the session refuse it

In `stdio` mode Ferro ACP sends its own session name, not the server’s. A server that follows the protocol refuses that. [Use `cli-json`](transports#stdio) until this is fixed.

## It waits as long as the agent does

The library takes a time limit, and the command uses 20 seconds. Neither stops the agent: a stand-in that took 25 seconds was still waited for. To be sure, set a limit from outside:

```sh
perl -e 'alarm 60; exec @ARGV' ferro-acp prompt --mode cli-json --harness codex --text "hello"
```

This stops `ferro-acp` after 60 seconds. The agent itself may run on for a while.

## An agent’s error can look like an answer

If a tool fails but prints a message, such as “Credit balance is too low”, you get that message as the reply, with exit code 0. Look in `raw_frame` for `is_error` if it matters.

## Some letters can break

Some programs write `é` as `\u00e9` in JSON. This version doesn’t read that form, and gives you `u00e9`. Letters that arrive as they are come through well.

## One question, one answer

There is no conversation: each prompt starts a new session. You see the reply when it is complete, not while it is written.

## The folder is ignored in cli-json

`--cwd` works only for `stdio`. For Claude Code and Codex, change folder first:

```sh
cd ~/my-project && ferro-acp prompt --mode cli-json --harness claude --text "What does this folder hold?"
```

## Platforms

The download is for a Mac with Apple silicon. It hasn’t been tried on other systems.

## No licence yet

The repository has no licence file. Ask before you ship it in something of your own.
