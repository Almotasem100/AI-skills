# Upstream: review-skills

| | |
|---|---|
| Source | https://github.com/amElnagdy/review-skills |
| Base commit | `d86102bd343390682f967405c3a2dd9bdeb24e4c` (upstream master dated 2026-11-19) |
| Copied | 2026-09-25, whole repository via `git archive` (no `.git`) |
| Owner | My tech lead. Approved for my use, modification and keeping. |
| Local changes | `babysit-pr` asks before publishing; direct CLI invocation resolves symlinked skill paths. The complete patch also normalizes one test-file EOF blank line. Diff in `local-changes.patch`. |
| Installed subset | `babysit-pr`, `debate-review` |

## LOCAL CHANGE — selective Codex summary port

Ported the read-only Codex summary harvest and fixtures from upstream #21 (`9ddcdad`), keeping the
vendor baseline unchanged. Only GitHub App summaries are considered; compare the round SHA with
the actual PR head and preserve local approval for review comments and retries. A failed summary lookup
leaves Codex unknown without discarding ordinary threads or reviews. A newer malformed summary does
not fall back to an older clean result.

## Local change: `babysit-pr` asks before publishing
Upstream tells the agent: "Don't stop to ask about blockers. Verify, fix, push, keep watching, report what
you did", and to reply to and resolve rejected findings immediately. My rule is: fix locally, **ask before
pushing, posting replies, creating tracking issues or resolving threads**, never auto-merge.

Changed in `skills/babysit-pr/SKILL.md` (every spot is marked `LOCAL CHANGE`):
- The section "Fix the blockers, autonomously" became "Fix the blockers, then ask before publishing". The
  agent still verifies and fixes on its own, but before publishing it shows in one message the commits,
  every reply, and any tracking issue (including its title and description). **One approval covers the whole round.**
- "Reply with evidence and resolve immediately" and "these can close anytime" now wait for that same approval.

Worth proposing upstream as an option (e.g. an "ask before publish" mode), so the patch disappears.

## LOCAL CHANGE — symlinked CLI entrypoint

When Node launches `review-pr.mjs` through a linked skill directory (including a Windows junction), it resolves
`import.meta.url` to the target while `process.argv[1]` may retain the link path. Comparing those paths lexically
made the CLI exit 0 without calling `main()`. The entrypoint now compares their real paths; the regression test
launches `--help` through a temporary directory symlink/junction and checks that usage text is printed.
The adjacent extra blank line at the end of upstream `review-pr.test.mjs` was also removed to keep the repository
whitespace check clean.

## Reviewed before copying (2026-09-25)
- No network calls of their own. External traffic only through `gh` (GitHub), `glab` (GitLab), `az` (Azure
  DevOps), which talk to the Git host.
- `debate-review` needs `delegate-skills` installed (it looks in `~/.agents/skills`, `~/.claude/skills`,
  `~/.codex/skills`) and two lanes named `review-main` and `review-debate`. It writes run artifacts to
  `~/.cache/debate-review/`.
- `babysit-pr` needs `gh` (or `glab`), `jq` and bash (Git Bash on Windows) for `scripts/threads.sh`.

## What I use
- `babysit-pr` (core): the Copilot / review-thread loop.
- `debate-review` (optional): big tickets only; two models cost tokens.

## Upstream update — 2026-10-09

Synced upstream `5b748c654bb060ef6bf86d0e7ae123979082a88a..3cfce3963b4d4d99a8b9059f1ece6726405b7bd3`.
The upstream change adds `debate-review --check` so configured reviewer lanes can be started and validated
before a PR needs them. It does not touch `babysit-pr`, so the local ask-before-publish safety change remains intact.

## Upstream update — 2026-12-04

Synced `533c5150` to `d86102bd`. Upstream adds `debate-review --spec` and hardens `debate-review` and
`babysit-pr` after issue #10 findings. Re-applied the local ask-before-publishing safeguard to the refreshed
`babysit-pr` text. The symlinked-entrypoint correction is separately marked above.

## Upstream update — 2026-11-18

Synced upstream `3cfce396..533c5150` (applied as a diff; `babysit-pr` untouched, local patch re-checked on the new
base). `debate-review` now deletes project agent config (`.claude`, `.codex`, `.opencode`, `opencode.json`,
`.mcp.json`, `.cursor`, `.gemini`, …) from its disposable PR/`--local` checkout after computing the diff, so a PR
cannot run hooks or MCP servers on the reviewer machine. Reviewed `scripts/lib/agent-config.mjs`: local file
deletion only, no network; it refuses to run on the protected (real) tree and does not follow symlinks.
`--check` only warns when such config exists in the real tree.

## Taking an upstream update

The stabilization patch marks local publication retry/input binding, attempt-specific evidence and workstation
publication locking, full Spec handoff, and permission/assignment boundaries. The offline publication fixture
exercises the actual CLI without a forge or reviewer process.

As in `delegate-skills/UPSTREAM.md`, with base `d86102bd`. After syncing a fresh upstream snapshot, re-apply
the complete local patch from the AI-skills checkout root:
`git -C vendor/amElnagdy/review-skills -c core.autocrlf=true apply --3way --unidiff-zero local-changes.patch`.
Re-read both affected skills. Preserve the ask-before-publishing boundary and inspect the `--spec` payload
handoff for privacy changes.
