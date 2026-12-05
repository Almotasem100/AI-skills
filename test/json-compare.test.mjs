import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const comparator = process.env.JSON_COMPARE_BASELINE ??
  fileURLToPath(new URL("../tools/json-compare/compare.mjs", import.meta.url));

function compare(t, reference, candidate, rules = {}) {
  const dir = mkdtempSync(join(tmpdir(), "json-compare-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const files = ["reference.json", "candidate.json", "rules.json"].map(name => join(dir, name));
  [reference, candidate, JSON.stringify(rules)].forEach((text, i) => writeFileSync(files[i], text));
  const result = spawnSync(process.execPath, [comparator, ...files.slice(0, 2), "--config", files[2], "--json"], { encoding: "utf8" });
  assert.ifError(result.error);
  return { status: result.status, error: result.stderr, report: result.stdout && JSON.parse(result.stdout) };
}

test("compares status even when the recorded bodies are identical", t => {
  const ok = '{"meta":{"status":200},"response":{"id":1}}';
  const failed = '{"meta":{"status":500},"response":{"id":1}}';
  const result = compare(t, ok, failed);
  assert.equal(result.status, 1);
  assert.deepEqual(result.report.changed, [{ path: "meta.status", reference: 200, candidate: 500 }]);
  assert.equal(compare(t, ok, ok).status, 0);
});

test("does not treat missing or mixed recording metadata as full equivalence", t => {
  const raw = '{"id":1}';
  const recording = '{"meta":{"status":200},"response":{"id":1}}';
  const incomplete = '{"meta":{},"response":{"id":1}}';
  for (const [reference, candidate] of [[recording, raw], [recording, incomplete], [incomplete, incomplete]]) {
    const result = compare(t, reference, candidate);
    assert.equal(result.status, 2);
    assert.match(result.error, /HTTP status/);
  }
});

test("unordered matching excludes ignored volatile fields, including nested unordered arrays", t => {
  const reference = '{"items":[{"a":"1","id":"x","tags":[1,2]},{"a":"2","id":"y","tags":[3]}]}';
  const candidate = '{"items":[{"a":"1","id":"y","tags":[3]},{"a":"2","id":"x","tags":[2,1]}]}';
  const result = compare(t, reference, candidate, { ignore: ["items[*].a"], unordered: ["items", "items[*].tags"] });
  assert.equal(result.status, 0);
  assert.deepEqual(result.report.ignoredByRules, ["items[*].a"]);
});

test("unordered matching detects real changes and retains duplicates", t => {
  const unordered = { unordered: ["items"] };
  assert.equal(compare(t, '{"items":[1,2,1]}', '{"items":[1,1,2]}', unordered).status, 0);
  assert.equal(compare(t, '{"items":[1,2,1]}', '{"items":[1,2,2]}', unordered).status, 1);
  assert.equal(compare(t, '{"items":[1,2,1]}', '{"items":[1,2]}', unordered).status, 1);
});

test("rejects input numbers that would silently round to equality", t => {
  for (const [reference, candidate] of [["9007199254740992", "9007199254740993"],
    ["1.0000000000000001", "1"], ["1e-400", "0"], ["1e400", "2e400"]]) {
    const result = compare(t, reference, candidate);
    assert.equal(result.status, 2);
    assert.match(result.error, /numeric precision/);
  }
});

test("preserves raw JSON, rename, ignore and string-versus-number reporting", t => {
  const result = compare(t, '{"id":"42","rate":0.10,"ignored":1}', '{"key":42,"rate":1e-1}', {
    rename: { id: "key" }, ignore: ["ignored"],
  });
  assert.equal(result.status, 1);
  assert.deepEqual(result.report.typeOnly, [{ path: "key", reference: "42", candidate: 42 }]);
  assert.deepEqual(result.report.ignoredByRules, ["ignored"]);
  assert.equal(compare(t, '"9007199254740993"', '"9007199254740993"').status, 0);
});
