# Roadmap

Current state and next steps only. History lives in Git and [docs/records/](records/README.md).

## Current state

- **Workflow:** the shared [contract](../instructions/orchestration-contract.md) owns outcomes, review, verification
  and authority. The optional [delegation profile](../instructions/ai-skills-delegation.md) assigns participants and
  CLI transport. Skills are replaceable capabilities.
- **Skills:** nine first-party skills in `skills/`, with vendored and pinned third-party skills listed in
  [manifest.md](../manifest.md).
- **Upstream snapshots:** delegate-skills `70b879e2` with Gemini kept in its separate overlay; review-skills
  `d86102bd`; guard-skills `95a54f2e`; vendored `two-axis-review` `e4d08bbd`. Selective fixes cover incomplete
  OpenCode costs and summary-only clean Codex PR reviews. The five source-installed Pocock
  skills remain pinned to `5863806d`.
- **Repository layout** (2026-11 cleanup): installable instructions are in `instructions/`, historical audits and logs
  are in `docs/records/`, and the tests check behavior and structure, not exact wording.
- **Delegation reliability:** delegation does not authorize commits or destructive discard. The 19 delegate skills
  plus the setup utility reuse existing authorization and allow routine in-scope corrections while preserving user
  work. A replacement writer needs process or session evidence that the previous implementer stopped or never
  started. The setup utility and all 19 relay folders are refresh-supported; Gemini-enabled installations need the
  overlay-based refresh path.
- **Verification:** final stabilization reported AI-skills 57/57, HDC policy 6/6, focused review CLI 9/9 and all
  three original reviewers accepted. Both affected masters synchronized and nine installed items refreshed with parity.
  Full historical Windows suite equivalence, full delegate matrix and native-host verification remain incomplete.
  See the [closeout record](records/workflow-stabilization-closeout-2026-12-05.md).

## Next

1. Resume normal engineering work. Confirm updated instructions load in the next relevant fresh session; exercise
   local debate-review and B9 on suitable authorized tickets. Refresh future changes only after source checks
   pass and with explicit owner authorization. The three extra OpenCode host AGENTS.md rules remain an open decision.
2. Gemini lanes already reference `opencode-delegate` with the `gemini-cli` provider. That provider runs Gemini
   CLI's independent YOLO loop; OpenCode per-tool approvals do not govern it. Confirm applicable Gemini CLI
   terms, account entitlements and corporate data-use approval before project use; verify the exact route when authorized.
3. Antigravity permits supported use of its unmodified harness, including headless, tool/subagent and ACP
   routes. No Antigravity lane or `agy` executable on PATH was found. Resolve account/model availability and
   corporate data-use authority before first use. Track the upstream ACP references in the research record.
4. Use the [focused exercises](../test/native-smoke/review-mechanics.md) when checking catch-up, changes to
   acceptance tests or UI evidence. Record source checks separately from observed behavior in an installed host.
5. Collect new friction in [friction-log.md](friction-log.md) and review it after a few real tickets.

## Deferred

- Cross-root OpenCode session continuation: demonstrated in a focused review; revisit as an optional transport
  when useful, without changing portable policy. Rune desktop migration remains deferred pending compatibility.
- General native-worker routing and new ZadLoop integration code. Current CLI routing and the profile's bounded
  recovery stay as they are.
- Desktop OpenCode 2.4.4 exposes Code Mode, automation and MCP skill support; PATH CLI 2.3.2 is a separate
  relay surface. Revisit MCP distribution or automation only for a concrete benefit and approved trust boundary.
- Publishing the Gemini overlay upstream (needs owner scope).
- A standalone installer and secret-free fleet/lane export examples.
- Research dispositions and revisit conditions: [December workflow research](records/workflow-research-reconciliation-2026-12.md).
- Candidate enhancements in [records/future-ideas.md](records/future-ideas.md) (team workspace, persistent
  coordination, watchdog, integrations). These are ideas, not planned work.
