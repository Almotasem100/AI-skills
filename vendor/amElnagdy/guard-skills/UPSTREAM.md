# Upstream: guard-skills

| | |
|---|---|
| Source | https://github.com/amElnagdy/guard-skills |
| Base commit | `95a54f2e366aafa0c2fd5fb7ee7e9c18e6779bee` (upstream commit dated 2026-11-24) |
| Copied | 2026-12-04, whole repository via `git archive` (no `.git`) |
| Owner | My tech lead. Approved for my use, modification and keeping. |
| Local changes | `test-guard` requires exact assertions for behavior-bearing values; incidental stub arguments may use broad matchers. |
| Installed subset | `clean-code-guard`, `test-guard`, `docs-guard` |

## Reviewed before copying (2026-09-25)
Instructions only: no scripts, no hooks, nothing executed. The `agents/openai.yaml` files are metadata for
Codex.

## Upstream update — 2026-12-04

Synced `ffa26036` to `95a54f2e`. `test-guard` now rejects match-anything matchers and adds boundary and
MC/DC row-selection guidance. No local changes were made.

## What I use
- `clean-code-guard`, `test-guard`, `docs-guard`: second-pass reviews after implementation.
- Not used: `wp-guard`, `woo-guard` (WordPress / WooCommerce). They stay in the copy so upstream diffs apply
  cleanly, but are not installed.
- **On ported legacy code** (e.g. a legacy migration): record the guard's findings, don't fix them in the same
  change. Moving code and fixing it are kept apart.

## Taking an upstream update
As in `delegate-skills/UPSTREAM.md`, with base `95a54f2e`.
Reapply `local-changes.patch` with `git apply --unidiff-zero` in a disposable upstream copy.
