# December stabilization closeout and next priorities

Date: 2026-12-05. Historical evidence, not runtime instructions.

## Completed baseline

| Repository | Stabilization revision |
| --- | --- |
| AI-skills | `458ac3640633c7a60bfb4d9562a09853a4180127` |
| HDC-documents | `97593b698158801b52959c21472251badcb828a0` |
| AI-plugins | `d5c772eeef812b5335eba9856b095fdea5e4f3fd` (unchanged) |

The owner's final Luna report confirms all three original focused reviewers accepted the final corrections, both
affected masters were fast-forwarded and synchronized, and all nine stale installed items were refreshed with
Gemini-aware parity. Backups, fleet configuration and pins were preserved. No stabilization blockers remained.
This supersedes the pending-publication status in the earlier [research record](workflow-research-reconciliation-2026-12.md).
Earlier evidence and limitations remain as recorded there.

The final reported offline results were AI-skills 57/57, HDC policy 6/6, focused review CLI 9/9; three affected vendor
patches applied and reversed cleanly. Comparator fail-before/pass-after evidence and Azure recovery regression
evidence are recorded in the earlier record. Full historical Windows suite equivalence, native host verification,
real B9 recordings and live publication behavior were not established.

## What changed

- Upstream snapshots were reconciled for delegate, review, guard and two-axis review skills; five Pocock source-installed
  skills retain their old pins. The separate Gemini overlay and local authorization safeguards were preserved.
- Shared workflow clarifies required versus optional checks, disposition of real defects, comparable failure identities,
  bounded inconclusive checks, reviewer continuation handles, related defect-pattern checks and authoritative spec access.
  Existing plan-review/plan-debate already support original sources and focused debate; no copied PR-specific stages.
- Review tooling isolates attempts, binds Azure retries to reviewed inputs, handles partial/lost-response recovery,
  serializes same-target publication on the workstation, and preserves full authorized spec coverage. Two-axis review
  handles eligible untracked-only work and approved specs. Babysit authority and behavior-bearing test matching are clarified.
- JSON comparison checks recording status, rejects incomplete/mixed metadata and unsafe numbers, and handles ignored
  fields in unordered arrays without losing duplicate multiplicity. HDC B9 documents the comparator location and fallback.
- Local debate-review can run without a forge or gh: use its documented local mode and authorized spec with configured
  review-main/review-debate routes. Native execution of this exact workflow on the owner's machine remains unverified.

## Demonstrated cross-root-session continuation

The owner's Luna report describes an independent manually created Opus 5.5 root review session, not a child of Luna.
Discovery used `opencode session list --max-count 5 --format json` and a message-history GET. The native subagent
tool rejected the root ID as not a child. Direct prompt POST returned HTTP 400. Luna verified the existing session
identity and successfully used `opencode run --session <authorized-id> <focused-prompt>` without model, agent or fork
overrides. The original session ID and Opus model were reported preserved; background shell completion returned stdout.
Two focused continuations succeeded. No plugin was required.

This establishes a reported working cross-root continuation case, not automatic notification, arbitrary session access,
busy-session steering, concurrent bidirectional messaging or permission equivalence. Future evaluation should use
explicitly authorized idle sessions, verify identity/role/route and scope, serialize requests to a target, avoid recursive
dispatch and competing writers, and preserve evidence and confidentiality. Do not add a new transport or automatic
session-discovery policy merely because a CLI operation exists. The portable contract remains host-neutral.

## Current host direction and future priorities

OpenCode remains the daily baseline; ZadLoop remains supported as an alternative. Existing experiments do not establish
universal quality, latency or token-cost superiority. T3 Code is a technical reference/optional interface, not a required migration.

[OpenCode tools](https://opencode.ai/docs/tools) and [MCP configuration](https://opencode.ai/docs/mcp-servers) describe
Code Mode's execute tool and default MCP grouping; nested tool permissions still apply. Desktop 2.4.4 exposed Code Mode
and automations in the reported environment; PATH CLI 2.3.2 is distinct. Full Code Mode and the experimental VM are
separate capabilities; do not assume they are enabled or compatible with every relay. Use normal Code Mode opportunistically
for independent retrieval and deterministic aggregation; no workflow or global config change needed. Real orchestration
performance is unmeasured. See [changelog](https://opencode.ai/changelog).

[OpenCode Rune](https://github.com/anomalyco/opencode-rune) is the official organization's Rust desktop rewrite, with
development builds and a distinct plugin architecture. No confirmed Electron retirement timetable was established.
Do not migrate until stable delivery and relevant provider, skill, session and UI-plugin compatibility are demonstrated.
UI performance claims are not agent reasoning benchmarks.

| Priority | Revisit condition |
| --- | --- |
| Local debate-review and B9 | First relevant authorized real ticket; no artificial benchmark needed |
| Cross-root continuation | Next bounded improvement cycle or repeated manual coordination friction |
| Code Mode | Use available normal capability during daily work; evaluate Full Code Mode separately if needed |
| CLI/Desktop version alignment | A required relay capability or compatibility fix justifies an authorized update |
| Antigravity | Confirm account/model entitlement, supported route and company data policy; no raw proxy |
| Native ACP | Watch upstream proposals #65489 and #68406; no custom bridge now |
| PR automations | Repeated PR/CI monitoring cost and authorized forge access |
| MCP skills | Concrete distribution benefit and trusted source/approval boundary |
| Gemini API CLI / multimodal tool results | Concrete need, permitted data, acceptable API billing, supported host loop |
| Rune, dashboard, Doctor, team workspace | Specific demonstrated need and stable compatible interfaces |
| Historical branches | Preserve refs; revisit only a concrete missing capability or authorized cleanup |

No new skill, plugin, scheduler, MCP server, fleet configuration or installation is authorized by this record.
