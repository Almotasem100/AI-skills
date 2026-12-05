# Roadmap

Current state and next steps only. History lives in Git and [docs/records/](records/README.md).

## Current state

- **Workflow:** the shared [contract](../instructions/orchestration-contract.md) owns outcomes, review, verification
  and authority. The optional [delegation profile](../instructions/ai-skills-delegation.md) assigns participants and
  CLI transport. Skills are replaceable capabilities.
- **Skills:** nine first-party skills in `skills/`, with vendored and pinned third-party skills listed in
  [manifest.md](../manifest.md).
- **Upstream snapshots:** delegate-skills `70b879e2` with Gemini kept in its separate overlay; review-skills
  `d86102bd`; guard-skills `95a54f2e`; vendored `two-axis-review` `e4d08bbd`. The five source-installed Pocock
  skills remain pinned to `5863806d`.
- **Repository layout** (2026-11 cleanup): installable instructions are in `instructions/`, historical audits and logs
  are in `docs/records/`, and the tests check behavior and structure, not exact wording.
- **Delegation reliability:** delegation does not authorize commits or destructive discard. The 19 delegate skills
  plus the setup utility reuse existing authorization and allow routine in-scope corrections while preserving user
  work. A replacement writer needs process or session evidence that the previous implementer stopped or never
  started. The setup utility and all 19 relay folders are refresh-supported; Gemini-enabled installations need the
  overlay-based refresh path.
- **Verification:** AI-skills root `npm test` includes offline comparator regressions. The focused Agy lane smoke passes; the full Windows
  delegate matrix remains incomplete after a 600-second timeout and a later run stopped early. The latest full
  review-skills run after the junction fix reported 45/75 passing, 28 failures and 2 skips. Individual failure
  equivalence remains unverified; the junction regression passes. See the December 2026 reconciliation record.
  Gemini overlay application, relay-parity and focused smoke checks passed.
  Behavior in installed hosts is checked with the [native-smoke pack](../test/native-smoke/README.md) and has not
  been rerun.

## Next

1. The December upstream refresh is complete per the local report; installed-file parity and discovery-name checks
   passed, but fresh native-host behavior remains unverified. Refresh installed changes only after source checks
   pass and with explicit owner authorization. Confirm normal loading on the next relevant session. Decide whether the three extra rules in the
   OpenCode host `AGENTS.md` belong in `instructions/global-instructions.md`.
2. Gemini lanes already reference `opencode-delegate` with the `gemini-cli` provider. That provider runs Gemini
   CLI's independent YOLO loop; OpenCode per-tool approvals do not govern it. Confirm applicable Gemini CLI
   terms, account entitlements and corporate data-use approval before project use; verify the exact route when authorized.
3. Antigravity permits supported use of its unmodified harness, including headless, tool/subagent and ACP
   routes. No Antigravity lane or `agy` executable on PATH was found. Resolve account/model availability and
   corporate data-use authority before first use. Track the upstream ACP references in the research record.
4. Collect new friction in [friction-log.md](friction-log.md) and review it after a few real tickets.

## Deferred

- General native-worker routing and new ZadLoop integration code. Current CLI routing and the profile's bounded
  recovery stay as they are.
- Desktop OpenCode 2.4.4 exposes Code Mode, automation and MCP skill support; PATH CLI 2.3.2 is a separate
  relay surface. Revisit MCP distribution or automation only for a concrete benefit and approved trust boundary.
- Publishing the Gemini overlay upstream (needs owner scope).
- A standalone installer and secret-free fleet/lane export examples.
- Research dispositions and revisit conditions: [December workflow research](records/workflow-research-reconciliation-2026-12.md).
- Candidate enhancements in [records/future-ideas.md](records/future-ideas.md) (team workspace, persistent
  coordination, watchdog, integrations). These are ideas, not planned work.
