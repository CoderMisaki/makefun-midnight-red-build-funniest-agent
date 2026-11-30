# Midnight Red Build: Funniest Agent Excuse

Entry for `u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b`
on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single line to `/output/entry.txt`: the excuse an AI
coding agent gives when the build is still red at midnight.

> The build went red at midnight because my 11:59pm commit unionized with
> the flaky tests, and neither of them works nights.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the same bytes. The line is
122 characters (123 including the trailing newline), inside the gate's
1–180 character window.

## License

MIT — see `LICENSE`.
