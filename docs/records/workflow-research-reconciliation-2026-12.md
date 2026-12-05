# December workflow research reconciliation

Source baseline: AI-skills `a2093dbc45a3dc00f94f1d9b09eef5427eb99730`; HDC-documents `011c07f`; AI-plugins `d5c772e`.
This is a decision record, not runtime policy or authority to install, publish, or change fleet configuration.

## Decisions

| Item | Disposition and revisit condition |
| --- | --- |
| IMP-01 migration parity | Retain existing differential verification and HDC B9 procedure; real endpoint recordings remain unverified. Exercise on a relevant authorized migration. |
| IMP-02 deterministic checks | Extend the existing owning checker/test when a concrete recurring failure warrants it; no universal checker. |
| IMP-03 verification signals | Preserve comparable failed-case evidence in the shared contract. |
| IMP-04 Code Mode | Available in the current Desktop host; prefer native capability. No custom plugin. CLI relay equivalence is unverified. |
| IMP-05 Skills over MCP | Desktop supports it. Defer distribution migration until a concrete benefit warrants adding a trusted source of instructions. |
| IMP-06 PR stewardship | Desktop exposes automation, including Code Mode actions. Revisit only with actionable events, session ownership, bounded recovery and existing publication approvals. |
| IMP-07 MCP/ACP delegation | Defer custom bridge until supported host interfaces, correlation, permissions, cancellation and account-use requirements are proven. |
| IMP-08 Claude desktop artifacts | Optional personal utility; no workflow integration. |
| IMP-09 OpenCode Rune | Defer migration; compare provider, skill and desktop-extension compatibility only when a separate evaluation is worthwhile. |
| IMP-10 Gemini API CLI | Optional utility with official companion skill; establish API cost, authentication and permitted data scope before use. |
| IMP-11 Antigravity | Current official terms permit supported use of the unmodified harness through headless, tool/subagent and ACP interfaces. No route activation; confirm the account/model and corporate data policy before project use. |
| IMP-12 multimodal tool results | Prefer supported direct provider/host capability; attachment input is not tool-result continuation. |
| IMP-13 execution efficiency | Clarify required versus optional verification and stopping inconclusive checks in the shared contract. Retain required review, project gates and owner authority. |

Research pointers: [Anthropic migration](https://www.anthropic.com/research/migrating-api-to-rust), [Claude Code Mode](https://code.claude.com/docs/en/code-mode), [OpenCode docs](https://opencode.ai/docs/), [Rune](https://github.com/anomalyco/opencode-rune), [Skills over MCP](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more), [Claude Ship](https://claude.com/resources/articles/introducing-claude-ship), [Gemini API CLI](https://github.com/google-gemini/gemini-api-cli), [T3 ACP PR](https://github.com/pingdotgg/t3code/pull/9348), [community ACP plugin](https://github.com/JoseGalRe/opencode-plugin-antigravity-acp), [Antigravity terms](https://antigravity.google/terms), [Antigravity FAQ](https://antigravity.google/docs/faq). Public capabilities and account guidance are version-specific; this research does not establish installed behavior or individual entitlements.

## Historical work

Previous inventory and source comparisons establish that the old friction-log observations are preserved in the reviewed historical records; HDC frontend guidance is superseded by current conventions; dashboard stages and their integration are deliberately parked, Gemini Doctor is deferred, and research branches are retained as evidence. HDC `origin/fix/v3-workflow-boundary` (`998070a`) is semantically contained: the merge-base diff affects only README rule 8 and the reading-scope line; both authorities are present on HDC master (`011c07f`, rule 8 and “Reading scope”). Preserve the ref. Other historical portable-workflow deltas were sampled rather than exhaustively reconciled.

## Provider and host evidence — 2026-12-05

- The [Antigravity terms §6](https://antigravity.google/terms) and [official FAQ](https://antigravity.google/docs/faq)
  permit supported interfaces on the unmodified runtime, including `agy -p` as a tool/subagent and ACP as a UI bridge.
  They prohibit external credential reuse, runtime bypass, raw model proxying and pooling or resale of entitlements.
  Section 5 addresses interaction review and use; opting out of improvement does not eliminate service processing.
  Managed accounts may have separate administrator terms. Account type, model entitlement, usage and corporate
  approval remain unverified; a subscription or privacy setting alone does not authorize customer-code transfer.
- [Gemini CLI terms and privacy](https://github.com/google-gemini/gemini-cli/blob/main/docs/resources/tos-privacy.md)
  separately prohibit direct third-party access to its backing service and depend on the sign-in method. The
  OpenCode plugin invokes the unmodified Gemini CLI; don't infer wrapper authorization from Antigravity terms.
- Observed `OpenCode.exe` 2.4.4 and PATH `opencode --version` 2.3.2. Code Mode and automation listing were available
  in the active host. The inspected location returned zero MCP servers and zero MCP-sourced skills; this does not
  inventory other locations. [OpenCode 2.4.4 release notes](https://github.com/anomalyco/opencode/releases/tag/v2.4.4)
  say versioned MCP skills run without asking by default. With no connected source here, no approval prompt or
  activation was exercised. Host-native permission, theme and compatibility behavior remains unverified.
- The global fleet references `opencode-delegate` → PATH OpenCode → `gemini-cli/gemini-3.8-flash` for API regression
  and functional docs, with `gemini-cli/gemini-3.1-pro-preview` in a default lane. The
  [provider](https://github.com/Almotasem100/AI-plugins/tree/d5c772eeef812b5335eba9856b095fdea5e4f3fd/opencode-gemini-cli-provider)
  launches its own Gemini CLI YOLO loop, without host per-tool approval or a native tool-result bridge.
  Configuration is not proof of actual dispatch, permission equivalence or entitlement. No fleet entries used
  `agy` in the inspected configs; `Get-Command agy` found no executable on PATH.
- Watch OpenCode [#65489](https://github.com/anomalyco/opencode/pull/65489) (Antigravity ACP provider)
  and [#68406](https://github.com/anomalyco/opencode/pull/68406) (ACP turn backend). They are upstream
  proposals, not installed capabilities or proof of external-agent isolation.

## Maintenance evidence

The upstream integration was merged and the owner-provided local report confirms 14 refreshed folders, installed-file parity and discovery-name checks, unchanged fleet/pins and retained backups. The full delegate matrix, exact review-suite baseline equivalence, independent focused rechecks and native host behavior remain unverified; these were accepted limitations, not passing tests.

The candidate retains the three verification-efficiency refinements. Stabilization adds disposition for genuine
defects found by optional checks, targeted sibling-pattern inspection and review continuation handles. The existing
plan-review and plan-debate instructions already require relevant original-source access; no skill edits are needed.

Comparator output still contains values and metadata. Shape-only output is deferred: a useful confidentiality
boundary would need an explicit policy for data-bearing keys and paths, filenames, parse diagnostics and metadata,
not just omitted value fields. No comparison output is treated as safe for external transfer by default.

## Stabilization evidence

- Original review continuation handles: architecture `ses_db928d653ffegxldcq45mDZLnj`, implementation
  `ses_db928d650ffeAeaoZaE1IgV5NZ`, independent research `ses_db92a1d3affeV2dpwUdL9BKWjK`.
  The technical reviews covered the three pinned masters and the pending patch; the independent research review
  also ran the pending AI-skills root suite (51 passing).
- Trigger and control for efficiency policy: an optional local comparison that finds a real status mismatch
  creates a finding; an optional probe that is unavailable and finds no defect does not add an acceptance gate.
  If a required check is unavailable, acceptance stays pending. Apply a sibling check when a confirmed pattern is
  capable of recurring within the affected boundary, rather than after a unique typo.
- Comparator proof on synthetic inputs: unfixed exited successfully for status mismatch, missing status and
  unsafe numbers, and incorrectly failed reordered items with ignored volatile fields. All six focused cases
  pass after correction, including the raw-JSON and duplicate-element controls. No HDC endpoints were called.
- The original research reviewer accepted the workflow and comparator and independently reproduced the four
  baseline failures and six corrected passes. Its B9 fallback guidance finding was corrected. Reviewer A accepted
  the other workflow fixes and found residual authority bypasses for stopping and re-review triggers; the skill
  now separates a stop from an explicit push and requires approval for posting either trigger.
- Reviewer B accepted attempt isolation, spec coverage and stale-input binding, but held publication for two
  Azure recovery paths. Against `d060c50e`, a fresh run after partial publication incorrectly posted again
  (exit 0); an exact retry after a lost summary response incorrectly exited 3. Both regressions pass after
  reconciling partial and completed attempts within the publication lock. The focused offline subset passed
  9/9. The original reviewers did not inspect these follow-up edits; publication and installed refresh are pending.
- Windows comparison against `a2093dbc`: `azure: read the pr, spot an existing review, post threads (fake az)`
  and `review-pr: Azure repo-dir rejects a same-named GitLab clone` both fail on both revisions with
  `spawnSync az ENOENT`; the shell fixtures cannot start in this host. This compares those two failure identities
  only; it does not establish equivalence of the full historical review-skills suite.
