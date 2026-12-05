#!/usr/bin/env node
// compare.mjs: diff two recorded JSON API responses (a reference and a candidate) and list every difference.
//
// Made for "old endpoint vs ported endpoint" checks: record the old response, record the new one with the
// same inputs, compare. Nothing is ignored silently: fields skipped by the config are listed in the report,
// and values that differ only in type (the string "42" vs the number 42) are reported in their own group.
//
// A recording is either the raw JSON response, or an envelope {"meta": {...}, "response": <json>}
// (HTTP status is compared; other metadata is printed for context).
//
// Usage: node compare.mjs <reference.json> <candidate.json> [--config <rules.json>] [--json]
// Rules file (all optional):
//   {
//     "ignore":    ["items[*].createdAt", "**.updatedAt"],   // paths to skip (listed in the report)
//     "rename":    {"userEmail": "email"},                    // reference path -> candidate path, applied first
//     "unordered": ["roles", "items"]                         // arrays compared regardless of order
//   }
// Paths: dot-separated keys, [n] or [*] for array items, * for any one key, ** for any depth.
// Exit code: 0 identical (after the rules), 1 differences found, 2 usage or input error. Node 18+, no deps.

import { readFileSync } from "node:fs";

function fail(msg) { console.error(msg); process.exit(2); }
const USAGE = "Usage: node compare.mjs <reference.json> <candidate.json> [--config <rules.json>] [--json] [--help]\nSee the header of compare.mjs for the rules file format. Exit: 0 identical, 1 differences, 2 usage/input error.";

function parseArgs(argv) {
  const o = { files: [], config: null, json: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--help") { console.log(USAGE); process.exit(0); }
    else if (argv[i] === "--config") o.config = argv[++i];
    else if (argv[i] === "--json") o.json = true;
    else if (argv[i].startsWith("--")) fail(`unknown option ${argv[i]}`);
    else o.files.push(argv[i]);
  }
  if (o.files.length !== 2) fail("Usage: node compare.mjs <reference.json> <candidate.json> [--config <rules.json>] [--json]");
  return o;
}

function load(file) {
  let text;
  let data;
  try {
    text = readFileSync(file, "utf8").replace(/^\uFEFF/, "");
    data = JSON.parse(text);
  }
  catch (e) { fail(`cannot read JSON from ${file}: ${e.message}`); }
  // Scan validated JSON, skipping quoted strings. Compare decimal spellings before rounding can hide a difference.
  for (const [token] of text.matchAll(/"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/gs)) {
    if (token.startsWith('"')) continue;
    const value = Number(token);
    if (!Number.isFinite(value) || (Number.isInteger(value) && !Number.isSafeInteger(value)) ||
        decimalForm(token) !== decimalForm(String(value))) {
      fail(`cannot compare ${file}: unsupported numeric precision`);
    }
  }
  const isEnvelope = data && typeof data === "object" && !Array.isArray(data) && "response" in data && "meta" in data;
  return isEnvelope ? { isEnvelope, meta: data.meta, body: data.response } : { isEnvelope, meta: null, body: data };
}

function decimalForm(token) {
  const [mantissa, exponent = "0"] = token.toLowerCase().split("e");
  const [integer, fraction = ""] = mantissa.replace(/^-/, "").split(".");
  const digits = (integer + fraction).replace(/^0+/, "");
  if (!digits) return "0";
  const significant = digits.replace(/0+$/, "");
  const scale = Number(exponent) - fraction.length + digits.length - significant.length;
  return `${mantissa.startsWith("-") ? "-" : ""}${significant}e${scale}`;
}

// ---- paths -------------------------------------------------------------------------------------------
const join = (base, key) => (typeof key === "number" ? `${base}[${key}]` : base ? `${base}.${key}` : key);
const tokens = (path) => path.replace(/\[(\d+|\*)\]/g, ".[$1]").split(".").filter(Boolean);

function matches(pattern, path) {
  const p = tokens(pattern), s = tokens(path);
  const walk = (i, j) => {
    if (i === p.length) return j === s.length;
    if (p[i] === "**") return Array.from({ length: s.length - j + 1 }, (_, k) => j + k).some((k) => walk(i + 1, k));
    if (j === s.length) return false;
    const ok = p[i] === s[j] || (p[i] === "*" && !s[j].startsWith("[")) || (p[i] === "[*]" && s[j].startsWith("["));
    return ok && walk(i + 1, j + 1);
  };
  return walk(0, 0);
}
const stripIndexes = (path) => path.replace(/\[\d+\]/g, "[*]");

// ---- rename: move values in the reference so its shape matches the candidate's --------------------------
function getAt(obj, keys) { return keys.reduce((o, k) => (o == null ? undefined : o[k]), obj); }
function applyRenames(body, renames, notes) {
  for (const [from, to] of Object.entries(renames ?? {})) {
    const fk = from.split("."), tk = to.split(".");
    const parent = getAt(body, fk.slice(0, -1));
    if (!parent || typeof parent !== "object" || !(fk.at(-1) in parent)) { notes.push(`rename ${from} -> ${to}: not present in reference`); continue; }
    const value = parent[fk.at(-1)];
    delete parent[fk.at(-1)];
    let target = body;
    for (const k of tk.slice(0, -1)) target = target[k] ??= {};
    target[tk.at(-1)] = value;
    notes.push(`rename ${from} -> ${to}`);
  }
}

// ---- diff ----------------------------------------------------------------------------------------------
const kind = (v) => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);
const applies = (patterns, path) => patterns.some(pattern => matches(pattern, path) || matches(pattern, stripIndexes(path)));
const compareKeys = (a, b) => a < b ? -1 : a > b ? 1 : 0;

function orderingKey(value, rules, path) {
  if (applies(rules.ignore, path)) return null;
  if (Array.isArray(value)) {
    const unordered = applies(rules.unordered, path);
    const keys = value.map((item, i) => orderingKey(item, rules, unordered ? `${path}[*]` : join(path, i)));
    if (unordered) keys.sort((a, b) => compareKeys(JSON.stringify(a), JSON.stringify(b)));
    return keys;
  }
  if (kind(value) === "object") {
    return Object.fromEntries(Object.keys(value).sort()
      .filter(key => !applies(rules.ignore, join(path, key)))
      .map(key => [key, orderingKey(value[key], rules, join(path, key))]));
  }
  return value;
}

function orderItems(items, rules, path) {
  return items.map(item => ({ item, key: JSON.stringify(orderingKey(item, rules, `${path}[*]`)) }))
    .sort((a, b) => compareKeys(a.key, b.key)).map(({ item }) => item);
}

function diff(a, b, rules, path, out) {
  if (isIgnored(path, rules, out)) return;
  const ka = kind(a), kb = kind(b);
  if (ka !== kb) {
    const numStr = (x, y) => typeof x === "string" && typeof y === "number" && x.trim() !== "" && Number(x) === y;
    if (numStr(a, b) || numStr(b, a)) out.typeOnly.push({ path, reference: a, candidate: b });
    else out.changed.push({ path, reference: a, candidate: b });
    return;
  }
  if (ka === "object") {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const p = join(path, k);
      if (!Object.hasOwn(b, k)) { if (!isIgnored(p, rules, out)) out.missing.push({ path: p, reference: a[k] }); }
      else if (!Object.hasOwn(a, k)) { if (!isIgnored(p, rules, out)) out.added.push({ path: p, candidate: b[k] }); }
      else diff(a[k], b[k], rules, p, out);
    }
    return;
  }
  if (ka === "array") {
    if (applies(rules.unordered, path)) {
      a = orderItems(a, rules, path);
      b = orderItems(b, rules, path);
      out.notes.add(`${stripIndexes(path) || "(root)"}: compared as unordered`);
    }
    if (a.length !== b.length) out.changed.push({ path: `${path}.length`, reference: a.length, candidate: b.length });
    for (let i = 0; i < Math.min(a.length, b.length); i++) diff(a[i], b[i], rules, join(path, i), out);
    return;
  }
  if (a !== b) out.changed.push({ path, reference: a, candidate: b });
}
function isIgnored(p, rules, out) {
  const hit = applies(rules.ignore, p);
  if (hit && p) out.ignored.add(stripIndexes(p));
  return hit;
}

// ---- main ----------------------------------------------------------------------------------------------
const opts = parseArgs(process.argv.slice(2));
let rules = { ignore: [], rename: {}, unordered: [] };
if (opts.config) {
  try { rules = { ...rules, ...JSON.parse(readFileSync(opts.config, "utf8").replace(/^﻿/, "")) }; }
  catch (e) { fail(`cannot read rules from ${opts.config}: ${e.message}`); }
}
const ref = load(opts.files[0]), cand = load(opts.files[1]);
const renameNotes = [];
applyRenames(ref.body, rules.rename, renameNotes);
const out = { changed: [], missing: [], added: [], typeOnly: [], ignored: new Set(), notes: new Set(renameNotes) };
if (ref.isEnvelope || cand.isEnvelope) {
  const validStatus = status => Number.isInteger(status) && status >= 100 && status <= 599;
  if (!validStatus(ref.meta?.status) || !validStatus(cand.meta?.status)) {
    fail("recording comparison requires valid HTTP status metadata on both inputs; use two raw bodies for body-only comparison");
  }
  if (ref.meta.status !== cand.meta.status) {
    out.changed.push({ path: "meta.status", reference: ref.meta.status, candidate: cand.meta.status });
  }
}
diff(ref.body, cand.body, rules, "", out);

const total = out.changed.length + out.missing.length + out.added.length + out.typeOnly.length;
const report = {
  reference: { file: opts.files[0], meta: ref.meta },
  candidate: { file: opts.files[1], meta: cand.meta },
  identical: total === 0,
  counts: { changed: out.changed.length, missing: out.missing.length, added: out.added.length, typeOnly: out.typeOnly.length },
  changed: out.changed, missing: out.missing, added: out.added, typeOnly: out.typeOnly,
  ignoredByRules: [...out.ignored].sort(), notes: [...out.notes],
};

if (opts.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const show = (v) => { const s = JSON.stringify(v); return s === undefined ? "undefined" : s.length > 120 ? s.slice(0, 117) + "..." : s; };
  const where = (p) => p || "(root)";
  console.log(`reference: ${opts.files[0]}${ref.meta ? `  ${show(ref.meta)}` : ""}`);
  console.log(`candidate: ${opts.files[1]}${cand.meta ? `  ${show(cand.meta)}` : ""}\n`);
  for (const d of out.changed) console.log(`CHANGED   ${where(d.path)}: ${show(d.reference)} -> ${show(d.candidate)}`);
  for (const d of out.missing) console.log(`MISSING   ${where(d.path)} (in reference only): ${show(d.reference)}`);
  for (const d of out.added) console.log(`ADDED     ${where(d.path)} (in candidate only): ${show(d.candidate)}`);
  for (const d of out.typeOnly) console.log(`TYPE-ONLY ${where(d.path)}: ${show(d.reference)} -> ${show(d.candidate)} (same value, string vs number)`);
  if (report.ignoredByRules.length) console.log(`\nIgnored by rules (not compared): ${report.ignoredByRules.join(", ")}`);
  if (report.notes.length) console.log(`Notes: ${report.notes.join("; ")}`);
  console.log(`\n${total ? `${total} difference(s)` : "IDENTICAL"}: ${out.changed.length} changed, ${out.missing.length} missing, ${out.added.length} added, ${out.typeOnly.length} type-only`);
}
process.exit(total ? 1 : 0);
