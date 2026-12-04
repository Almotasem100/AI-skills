# Third-party skills reconciliation — 2026-12-04

## Scope and source pins

Reconciled the requested upstream updates on `maintenance/upstream-skills-december-2026`, based at
`547ca295dca9ca03571dc61c0c0e85b25b20ed07`. Changes remain uncommitted. The four refreshed sources are:

| Source | Reconciled baseline |
|---|---|
| `amElnagdy/delegate-skills` | `70b879e291da96ec10feb1840aafdc214c45609c` |
| `amElnagdy/review-skills` | `d86102bd343390682f967405c3a2dd9bdeb24e4c` |
| `amElnagdy/guard-skills` | `95a54f2e` |
| `mattpocock/skills` (`two-axis-review` only) | `e4d08bbd` |

The five source-installed Pocock skills remain pinned to `5863806d`. Gemini remains a separate overlay on
`70b879e2`; its `permissionMode` → `approvalMode` mapping and the orchestrator-identity vocabulary row are
preserved, with one Gemini CLI vocabulary row. The October 24 stash was inspected read-only and left untouched.

## Preserved local boundaries

- Antigravity does not request Auto by default. `--read-only` passes `--sandbox`, not
  `--dangerously-skip-permissions`; the Git tripwire detects covered changes and does not enforce read-only access.
  The upstream fleet-lane test expected the prohibited permission bypass, so its expectation was corrected and the
  vendor patch regenerated from the pinned pre-overlay baseline.
- `babysit-pr` retains ask-before-publishing for pushes, replies, deferred tracking-issue creation and thread
  resolutions. The regenerated local patch applies to `d86102bd`.
- The two proposed review-payload privacy additions were reverted at the owner's direction. Existing project
  policy remains in force: `AGENTS.md` prohibits transmitting secrets, credentials, tokens or customer data, and
  `instructions/global-instructions.md` requires preserving confidential material and credentials.
- The Gemini overlay was not copied into the delegate vendor snapshot. No installation or host configuration was
  changed.

## Supplemental executable review

- **Medium finding fixed:** `review-pr.mjs` compared `path.resolve(process.argv[1])` with
  `fileURLToPath(import.meta.url)`. Launching through a Windows junction preserved the junction in `argv[1]` but
  resolved the module URL to its target, so the script exited 0 without calling `main()`. Reproduced on this host
  with `node <junction>\scripts\review-pr.mjs --help` (exit 0, no output). The entrypoint now compares both real
  paths. The regression test in `test/agent-config.test.mjs` passes 1/1 when run by name; its Windows fixture uses
  a directory junction and its POSIX fixture uses a directory symlink.
- Rebuilt `local-changes.patch` from exact `d86102bd` with zero-context hunks; it includes the approved
  ask-before-publishing safeguard, the pending `--spec` proposal, the symlink correction and regression test, and
  the EOF blank-line normalization. The patch applies with the documented `--3way --unidiff-zero` command and
  reverse-restores the pinned tree. The original requirements/standards reviewers have not yet rechecked these
  corrections; no replacement reviewer call was made because their session handles were not available here.
- The supplemental audit also raised lower-severity Windows cleanup/path-validation/config-recovery and
  cross-platform test-coverage concerns. They remain follow-up items, not changed in this reconciliation; the
  full review-skills suite still has environment-blocked results below.

## Privacy additions — reverted at owner direction

The two unapproved additions were removed from the skill texts, local patches and user-facing metadata. Existing
privacy policy remains unchanged: root `AGENTS.md` prohibits transmitting secrets, credentials, tokens and customer
data, while `instructions/global-instructions.md` requires preserving confidential material and credentials.

- **`two-axis-review`:** the proposal would have required inspection of tracked diffs, untracked contents and prompt
  materials before dispatch, with stop/ask when protected content could not be safely excluded. It would have made
  existing policy more operational, but could add substantial inspection overhead for large reviews. The addition
  was not approved and is reverted.
- **`debate-review --spec`:** the proposal would have highlighted that caller-supplied file/stdin text is inserted
  into the main reviewer brief, with stop/ask when safe redaction made the spec incomplete. Existing privacy policy
  remains; this reminder was not approved and is reverted.

## Verification

- Root `npm test`: final run on 2026-12-05 passed **51/51**. The preceding full run had one intermittent failure
  in `Gemini overlay applies...` (`explicit 1s watchdog overrides saved 90s timeout`); the targeted rerun passed
  1/1 and the subsequent full run passed.
- Focused `node test/relay-smoke.mjs --only delegate-setup`: passed all checks, including the corrected Agy
  read-only lane assertion. The full Windows delegate matrix did not complete: one run exceeded 600 seconds;
  a later run was stopped early to limit wait and its partial output showed a Claude orphan-near-timeout mismatch.
  No complete result is available.
- Review-skills Node suite after the symlink fix and privacy reversion: **75 tests; 45 passed, 28 failed,
  2 skipped**. The earlier pre-fix run was **74 tests; 44 passed, 28 failed, 2 skipped**. Thus, the failure count
  and recorded host-limitation categories existed before this correction, and the added junction regression passes.
  The earlier per-test failure list is not available here, so exact test-by-test identity was not established; do
  not treat every current failure as proven pre-existing. Current failures include Windows ESM path loading,
  symlink `EPERM`, unavailable WSL, missing `mkfifo`/`az`/`glab`, Windows executable-mode behavior, and a GitHub
  Enterprise test's POSIX `:` PATH separator. No actual regression from the junction correction or privacy
  reversion was identified.
- Gemini overlay: applied to a disposable copy of the pinned vendor source; vocabulary uniqueness checks passed;
  `node test/relay-parity.mjs` and `node test/relay-smoke.mjs --only gemini,package-shape,syntax` passed.
- The delegate patch was already checked against its pinned source base. After the privacy reversion, both review
  and Pocock local patches were regenerated and their apply/reverse procedures passed against the existing pinned
  source verifiers; the review patch retains the ask-before-publishing safeguard and junction correction, and the
  Pocock patch retains only the approved rename.
- Independent focused standards/requirements rechecks were unavailable. No attempt was made to recover reviewer
  sessions and no additional AI reviewer was launched, as directed.
- `git diff --check` previously flagged the refreshed test's extra EOF blank line and whitespace-only context
  markers in the serialized patches. The test EOF was normalized and both local patches were regenerated with
  zero-context hunks; final `git diff --check` passed (only Git LF-to-CRLF conversion notices).
- Root `npm test` was not repeated: its last run passed **51/51**, and this task changed only vendor guidance,
  documentation and serialized patches. Native installed-host verification was not run.

## Checkpoint

Independent focused standards/requirements rechecks were unavailable; no attempt was made to recover reviewer
sessions and no additional AI reviewer was launched. The owner accepted the incomplete full delegate matrix,
lower-severity deferred findings and missing native installed-host verification for this maintenance round. No
merge or installed-skill refresh is included.
