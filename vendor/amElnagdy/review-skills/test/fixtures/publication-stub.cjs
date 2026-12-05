// LOCAL CHANGE: offline, Windows/POSIX fixture for the review CLI's publication flow.
const fs = require('node:fs');
const path = require('node:path');
const { syncBuiltinESMExports } = require('node:module');
const children = require('node:child_process');
const { FIXTURE_LOG, FIXTURE_BASE, FIXTURE_FAIL, FIXTURE_RACE } = process.env;
let threadReads = 0;
const ok = (value = '') => ({ status: 0, stdout: typeof value === 'string' ? value : JSON.stringify(value), stderr: '' });
const fixture = name => JSON.parse(fs.readFileSync(path.join(__dirname, 'azure', `${name}.json`)));

children.spawnSync = (command, args) => {
  const after = flag => args[args.indexOf(flag) + 1];
  if (command === 'az') {
    if (args[0] === 'account') return ok('fixture-token');
    const url = after('--url');
    if (after('--method') === 'POST') {
      const payload = JSON.parse(fs.readFileSync(after('--body').slice(1)));
      if (FIXTURE_FAIL === '1' && payload.status === 'closed') return { status: 1, stderr: 'fixture summary failure' };
      const id = payload.status === 'closed' ? 2 : 1;
      fs.appendFileSync(FIXTURE_LOG, `${JSON.stringify({ ...payload, id })}\n`);
      if (FIXTURE_FAIL === 'lost-response' && payload.status === 'closed') {
        return { status: 1, stderr: 'fixture summary response lost' };
      }
      return ok({ id });
    }
    if (url.includes('/changes?')) return ok({ value: [] });
    if (url.includes('/iterations?')) return ok(fixture('iterations'));
    if (url.includes('/threads?')) {
      if (FIXTURE_RACE && ++threadReads === 2) return ok(fixture('threads-with-summary'));
      const posted = fs.existsSync(FIXTURE_LOG) ? fs.readFileSync(FIXTURE_LOG, 'utf8').trim().split('\n').map(JSON.parse) : [];
      return ok({ value: posted });
    }
    const pr = fixture('pr');
    if (FIXTURE_BASE) pr.lastMergeTargetCommit.commitId = FIXTURE_BASE;
    return ok(pr);
  }
  if (command === 'git') {
    if (args.includes('remote')) return ok('https://dev.azure.com/wscegy/Kultura/_git/kultura-mobile');
    if (args.includes('rev-parse')) return ok(args.at(-1).replace(/\^\{commit\}$/, ''));
    if (args.includes('diff')) return ok('diff --git a/a.txt b/a.txt\n--- a/a.txt\n+++ b/a.txt\n@@ -0,0 +1 @@\n+x');
    if (args.includes('worktree') && args.includes('add')) fs.mkdirSync(args.at(-2));
    if (args.includes('worktree') && args.includes('remove')) fs.rmSync(args.at(-1), { recursive: true });
    return ok();
  }
  if (command === 'node') {
    if (args.includes('--help')) return ok('--read-only');
    const directory = after('--out-dir');
    const role = path.basename(directory);
    const finding = { id: 'F1', axis: 'spec', file: 'a.txt', line_start: 1, line_end: 1, severity: 'blocking', claim: 'fixture' };
    const answer = {
      main: { schema: 'debate-review.findings.v1', verdict: 'needs-attention', findings: [finding] },
      debate: { schema: 'debate-review.debate.v1', verdicts: [{ id: 'F1', verdict: 'confirm' }], new_findings: [] },
      final: { schema: 'debate-review.final.v1', findings: [{ ...finding, status: 'agreed' }] },
    }[role];
    fs.writeFileSync(path.join(directory, 'result.json'), JSON.stringify({
      status: 'completed', finalMessage: JSON.stringify(answer), sessionId: `fixture-${role}`,
    }));
    return ok();
  }
  throw new Error(`unexpected subprocess in offline fixture: ${command}`);
};
syncBuiltinESMExports();
