import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const cli = fileURLToPath(new URL("../tools/url-map/url-map.mjs", import.meta.url));

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "url-map-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (repo, ...args) => execFileSync("git", ["-C", join(root, repo), ...args], { encoding: "utf8" }).trim();
  const write = (file, text) => writeFileSync(join(root, file), text);
  function commit(repo) {
    git(repo, "add", ".");
    git(repo, "-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "commit", "-qm", "Fixture");
    return git(repo, "rev-parse", "--short", "HEAD");
  }
  for (const repo of ["backend", "frontend"]) {
    mkdirSync(join(root, repo));
    git(repo, "init", "-q", "-b", repo);
  }
  mkdirSync(join(root, "backend/src/main/java"), { recursive: true });
  write("backend/src/main/java/Sample.java", '@WebServlet("/scheduled") class Sample {}\n');
  const backendSha = commit("backend");
  const frontend = { repoRoot: "frontend", file: "frontend/urls.ts", prefixConst: "Gate", objects: ["Routes"] };
  function run(config = frontend) {
    write("map.json", JSON.stringify({ repoRoot: "backend", frontend: config ?? undefined, outTsv: "map.tsv", outMd: "map.md" }));
    execFileSync(process.execPath, [cli, "--config", join(root, "map.json")]);
    return ["map.tsv", "map.md"].map(file => readFileSync(join(root, file), "utf8"));
  }
  return { write, commit, run, backendSha, frontend };
}

const urls = 'export const Routes = { one: "/one", two: \'/two\' };\nexport const Direct = "/direct";\n';

test("URL map CLI records independent checkout changes and resolves both literal quote styles", t => {
  const f = fixture(t);
  f.write("frontend/urls.ts", 'export const Gate = "/double";\n' + urls);
  const frontendSha = f.commit("frontend");
  const clean = f.run();
  for (const artifact of clean) {
    assert.ok(artifact.includes(`backend @ ${f.backendSha} (clean)`));
    assert.ok(artifact.includes(`frontend @ ${frontendSha} (clean)`));
    assert.match(artifact, /\/double\/one/);
    assert.match(artifact, /\/double\/two/);
  }
  f.write("frontend/urls.ts", "export const Gate = '/single'\n" + urls);
  for (const artifact of f.run()) {
    assert.ok(artifact.includes(`backend @ ${f.backendSha} (clean)`));
    assert.ok(artifact.includes(`frontend @ ${frontendSha} + uncommitted changes`));
    assert.match(artifact, /\/single\/one/);
    assert.match(artifact, /\/single\/two/);
  }
  const changedSha = f.commit("frontend");
  assert.notEqual(changedSha, frontendSha);
  for (const artifact of f.run()) assert.ok(artifact.includes(`frontend @ ${changedSha} (clean)`));
});

test("URL map CLI reports unresolved prefixes and keeps independent callers", t => {
  const f = fixture(t);
  for (const prefix of ["", 'export const Gate = resolveGate();\n', 'export const Gate = "/base" + "/dynamic";\n', 'export const Gate = "/base"\n  + suffix;\n']) {
    f.write("frontend/urls.ts", prefix + urls);
    for (const artifact of f.run()) {
      assert.match(artifact, /frontend prefix Gate unresolved/);
      assert.match(artifact, /\/direct/);
      assert.doesNotMatch(artifact, /\/(?:one|two)\b/);
    }
  }
  const [tsv, md] = f.run();
  assert.match(tsv, /frontend source: unknown/);
  assert.match(md, /frontend \*\*unknown\*\*/);
  const [backendTsv, backendMd] = f.run(null);
  assert.ok(backendTsv.startsWith(`# url-map · source: backend @ ${f.backendSha} ·`));
  assert.ok(backendMd.includes(`from **backend @ ${f.backendSha}**`));
  assert.match(backendTsv, /\/scheduled/);
  assert.doesNotMatch(backendTsv, /frontend source:/);
});
