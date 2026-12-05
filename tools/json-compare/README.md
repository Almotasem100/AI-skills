# json-compare

Diff two recorded JSON API responses (a reference and a candidate), e.g. an old endpoint vs its ported
version. Node 18+, no dependencies. Full usage in the header of `compare.mjs`.

```
node compare.mjs <reference.json> <candidate.json> [--config rules.json] [--json]
```

- Two raw JSON inputs compare bodies only. Two `{"meta": {"status": ...}, "response": ...}` recordings
  compare HTTP status and body. Other metadata is printed for context. Mixing the formats or missing a
  valid status in either recording is an input error.
- Rules (optional): `ignore` paths, `rename` reference→candidate paths, `unordered` arrays. Paths use `a.b`,
  `[n]`/`[*]`, `*` (one key), `**` (any depth).
- Unordered arrays retain duplicates; use `[*]` for fields to ignore regardless of element order. Exact
  indexes on unordered arrays apply to the resulting comparison positions.
- Nothing is ignored silently: ignored paths are listed; string-vs-number differences with the same value are
  reported as **TYPE-ONLY**.
- Exit 0 = identical after the rules, 1 = differences, 2 = bad input, including numeric literals the
  comparator cannot safely distinguish. Keep large identifiers as JSON strings.
- Output contains input values and metadata. Keep it within the same data-access boundary as the recordings.

Validated on sample data covering each rule above; project-specific recording runbooks live in the project.
