# Upstream: mattpocock/skills (only `code-review`, renamed `two-axis-review`)

| | |
|---|---|
| Source | https://github.com/mattpocock/skills (MIT, `LICENSE` copied alongside) |
| Base commit | `e4d08bbd9e963d9c2ffabefe892a6b2e7f3d1ed1` (upstream main dated 2026-12-04) |
| Copied | 2026-09-25: only `skills/engineering/code-review/` → `skills/two-axis-review/`, plus `LICENSE` |
| Local changes | Rename `code-review` to `two-axis-review`. Diff in `local-changes.patch` |
| Installed subset | `two-axis-review` only |

The other Pocock skills I use (`grill-me`, `grilling`, `grill-with-docs`, `domain-modeling`, `handoff`) are
unchanged, so they stay pinned in `manifest.md` and are not copied here.

## Local changes

### Rename `code-review` → `two-axis-review`
Claude Code ships a built-in skill called `code-review`. With both installed under one name, it is unclear
which one Claude picks (after installing Pocock's, Claude's live skill list showed no second `code-review`).
The two are not substitutes: Claude's built-in only hunts bugs and only runs in Claude; this one checks the
diff against the repo's standards **and** against the spec (the LLD), and works in any agent.

Changed (each spot marked `LOCAL CHANGE`):
- `SKILL.md`: `name: two-axis-review`, plus a comment saying why.
- `agents/openai.yaml`: display name "Two-Axis Review".

## Reviewed before copying (2026-09-25)
Instructions only, no scripts. It runs `git diff`, `git log`, `git rev-parse` and starts two sub-agents
(agents without sub-agents run the two reviews one after the other). If `docs/agents/issue-tracker.md` is
missing, it tells you to run `setup-matt-pocock-skills`: **ignore that** (it writes files into the repo) and
give it the LLD path as the spec instead.

## Upstream update — 2026-10-10

Synced the renamed `two-axis-review` copy from upstream `code-review` at
`c55ee46073ed923f86ce59a5eb3b6d895095d1b7..49dd158d1076134a641b33efb035946536778336`.
The upstream changes broaden standards-file discovery, loosen the issue-tracker wording so it is not tied to one
hard-coded path, and clarify that the two review sub-agents should be issued together in the foreground. The local
rename remains the only local behavior change.

The other pinned Pocock skills (`grill-me`, `grilling`, `grill-with-docs`, `domain-modeling`, `handoff`) are all
installed from the same commit, `5863806d`, as recorded in `manifest.md` and `GUIDE.md`. Their glossary contract
(`GLOSSARY.md`, which upstream renamed from `CONTEXT.md`) is described in `manifest.md`.

## Upstream update — 2026-12-04

Synced the vendored review skill from `5863806d` to `e4d08bbd`. Upstream commit `793bb19` adds review of
uncommitted work. The five other Pocock skills installed from source remain pinned to `5863806d`.
The local rename remains.

## Upstream update — 2026-11-18

Synced `49dd158d..5863806d`. In the skills used here, the only changes are one sentence each: `code-review`
(`two-axis-review`) and `grilling` now say to start sub-agents with a fresh context window. `grill-me`,
`grill-with-docs`, `domain-modeling` and `handoff` are unchanged. The pinned skills move to the same commit.
`local-changes.patch` needed only its base blob hash updated; it applies cleanly to the new base.

## LOCAL CHANGE — two-axis input handling

The approved specification takes precedence over inferred references. Review untracked-only changes and inspect
relevant untracked contents in both axes. Use the existing project's tracker instructions when discovery is needed.

## Taking an upstream update
1. Clone upstream outside this repo and read what changed in `skills/engineering/code-review/` since the base.
2. Copy the fresh `code-review` folder contents into `skills/two-axis-review/`, then apply the local patch
   on a disposable copy:
   `git -C vendor/mattpocock/skills -c core.autocrlf=true apply --unidiff-zero local-changes.patch`.
3. Record the new base commit here and in `manifest.md`; keep the five source-installed Pocock skills at their
   separately recorded pin unless explicitly authorized to update them.
