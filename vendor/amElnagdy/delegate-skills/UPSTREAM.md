# Upstream: delegate-skills

| | |
|---|---|
| Source | https://github.com/amElnagdy/delegate-skills |
| Full vendored baseline | `70b879e291da96ec10feb1840aafdc214c45609c` (upstream master dated 2026-12-02, synced 2026-12-04) |
| Original copy | 2026-09-25, whole repository via `git archive` (no `.git`) |
| Owner | My tech lead. Approved for my use, modification and keeping. |
| Local changes | Repository links, OpenCode guidance, delegation authority, and Antigravity permission corrections; recorded in `local-changes.patch`. Gemini remains a separate overlay. |
| Installed subset | `delegate-setup`, `codex-delegate`, `agy-delegate`, `opencode-delegate`; plus `gemini-delegate` via `overlays/gemini-delegate/` |

## LOCAL CHANGE — OpenCode cost reporting

Selectively adapted `d2a17a9` without advancing the vendor baseline. Report cost as unknown when
steps are unfinished or a step-finish event has no valid cost. Fake-CLI tests exercise those cases,
a complete stream, no events carrying cost, and a reported zero.

## Full upstream snapshot — 2026-12-04

Synced `48b53d33` to `70b879e2`. Reviewed the executable changes: fleet resolution adds explicit per-orchestrator selectors, the OpenCode dispatch script adds isolated config and stall handling, and the Copilot dispatch script tightens evidence handling and Windows output-directory grants. Antigravity adds mode diagnostics and Edit-tool scope documentation; a separate upstream change requested Auto on write runs and paired `--read-only` with `--dangerously-skip-permissions`. Those two Antigravity behaviors are not retained locally: see the permission correction below. Shared version probes now allow 60 seconds. No new credential, network, or telemetry behavior was introduced by the reviewed changes.

The target and its offline delegation tests are in the vendor tree. Gemini was separately rebased onto this vendor snapshot; its `permissionMode` → `approvalMode` conversion is retained. The overlaid `AGENTS.md` keeps the upstream orchestrator-identity row and contains one Gemini CLI vocabulary row.

## Full upstream snapshot — 2026-11-19

Synced the complete upstream tree from `3aa72d68` to `48b53d33` (64 files). Reviewed the executable changes in the
installed skills before copying: the OpenCode relay now token-validates `--agent` and `--session` (they reach
`cmd.exe` on Windows), `delegate-setup` recognizes OpenCode credential rows ending in `stored` and registers the new
`mcode` implementer, and the Codex relay gains an opt-in `--no-project-doc`. No new network, credential or telemetry
behavior. Upstream removed `codex-background` (and its instructions in the implementer skills) and added
`mcode-delegate`; neither is installed here. `local-changes.patch` content is unchanged (line numbers only) and
applies to the new base with `--unidiff-zero`.

**Verification at `48b53d33` (2026-11-19 only):** the upstream relay-parity and opencode, codex, agy,
delegate-setup, package-shape and syntax smoke suites passed on Windows 11 / Node 22.19 for that tree and its
Gemini overlay build (plus the gemini suite on the overlay build); delegate-setup took about six minutes. These
results do not establish test status for the later `70b879e2` snapshot.

## Full upstream snapshot — 2026-10-14

Synced the complete upstream tree from `8ef02103ad99b53801f2b13d04755313fbbfafb2` to `3aa72d681a79e2a9d09bd9a316353003ae1cb4a7`. The full snapshot includes Muse delegation, Codex background support, Codex network/web-search/subagent controls, Antigravity and Cursor stall handling, other relay updates, documentation and tests. The previously refreshed `delegate-setup` matches upstream; OpenCode model tokens including `@` and `~` remain accepted.

The vendored source does **not** contain the Gemini relay or Gemini-specific lane validation/normalization. Those stay in the separate, already rebased overlay pinned to the same upstream commit. Preserve the overlay's `permissionMode` to `approvalMode` mapping when preparing installed Gemini-enabled `delegate-setup`; copying only the vendor folder is insufficient.

**Verification at the `3aa72d68` snapshot (2026-10-14 only):** the complete file transfer was checked against
upstream blob SHAs (except the two intentionally patched documentation-link files). Focused Windows 11 / Node 22.19
fake-CLI tests of the earlier narrow reconciliation passed for delegate-setup, Gemini and OpenCode, with event scanner
26/26; a separate broad relay run had seven Windows orphan-near-timeout failures. Node 24 compatibility was
unverified. These are historical results and do not describe the later `70b879e2` snapshot.

## LOCAL CHANGE — repository-link corrections

The vendored README and CONTRIBUTING guide use absolute upstream GitHub issues/PR links rather than relative links which resolve into the parent repo. On a clean checkout of the pinned upstream base, use the LF copy of `local-changes.patch`: run `git apply --check --unidiff-zero <patch>` before `git apply --unidiff-zero <patch>`, then compare the reconstructed files to the vendor snapshot. Do not add Gemini changes to this patch.

## LOCAL CHANGE — delegation authority

Delegation guidance distinguishes commit and destructive-discard authority from routine in-scope corrections.
Existing authorization still applies. The cumulative patch includes these edits separately from the Gemini overlay.

## LOCAL CHANGE — OpenCode continuation and effective permissions

The OpenCode skill, its brief/dispatch references and the relay's comment-derived `--help` distinguish requested plan-agent behavior from enforced
containment: the relay omits `--auto` for plan runs but does not revoke host-configured tool permissions.
The brief/dispatch references also match the existing relay's model/variant handling: resume can inherit a model,
but an explicit variant on OpenCode 2.x needs an explicit or lane-resolved model. No relay execution logic or host settings
are changed; the relay script changes only comments and the help text derived from them. Inline `LOCAL CHANGE`
markers identify the corrected guidance; the patch preserves all six changed upstream files (the two link files,
three OpenCode documents and the relay's comment/help correction).

## LOCAL CHANGE — Antigravity access claims

Write runs inherit Antigravity's configured agent mode; the relay neither writes an `agentMode` setting nor
requests Auto. `--read-only` passes `--sandbox` only and never grants `--dangerously-skip-permissions`.
Antigravity's Edit tool can still change files, so the Git fingerprint is a post-run detector for covered
working-tree changes, not write prevention. A clean result means no covered change was observed, not that access
was blocked; extra `--add-dir` workspaces are outside that check. Logged `agentMode` and `toolPermission` are
diagnostics, not proof of enforced access.

The local correction is marked in the affected docs, relay comments, tests and `delegate-setup` schema note.
`test/relay/agy.mjs` checks that the relay never requests Auto or permission bypass for `--read-only`, and that a
fake direct edit is detected without being described as prevented. The fleet-lane regression in
`test/relay/delegate-setup.mjs` also asserts that a `readOnly` lane does not pass the permission-bypass flag.
The README records the measured direct-CLI experiments separately from the relay's behavior.

## Updating again

1. Review commits and executable-script changes after the pinned upstream base before copying new files.
2. Preserve repository-link, OpenCode, delegation-authority and Antigravity access corrections. Regenerate
   `local-changes.patch` as one LF diff from the pinned upstream tree, retaining upstream file modes.
3. Rebase `overlays/gemini-delegate/changes.patch` separately over this vendor tree, update its upstream base pin,
   and validate config/lane behavior plus relay tests.
4. Update the baseline in this file and `manifest.md` only after confirming the copied snapshot and intentional differences.
5. Installing skills, changing lane configurations, and applying Gemini overlay are separate, explicitly reviewed actions.
