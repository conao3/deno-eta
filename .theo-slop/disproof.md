# Stage 2 independent review

Reviewed ed7b18fc79408f17776c761d6960653b66bc7c7d. The audit lists zero formal
findings. The totals cover the two proposals in the supporting notes. Neither
survived. No sleep veto or actions.lock update is needed.

## Reusing the last compiled template (disproved)

The reported 2.699x gain applies to repeated large templates. The demo and file
paths in eta.ts each render once. Library callers can reuse templates, but they
can also configure the same Eta 2.2.0 module between calls.

I compiled `<%= it.name %>` once with default settings, then compared
`renderYaml` on YAML `name: <x>` with Eta's `render` on that function and
`{name: "<x>"}`. Both returned `&lt;x&gt;`. After calling Eta's
`configure({autoEscape: false})`, the exported function returned `<x>` while the
compiled function still returned `&lt;x&gt;`. Restoring escaping made them agree
again. The proposed template-only key changes observable output. The timing does
not establish a gain for a corrected implementation.

## Omitting the CI type check (disproved)

eta_test.ts statically imports eta.ts and the workflow runs deno test with
checking enabled. The reported combined and test-only medians give 4.5359 /
4.198 = 1.081x. The three trials per group overlap in duration and ran in fixed
groups. This establishes neither a 1.5x improvement nor a deterministic saving.
No cross-run cache benefit was measured. Both action tags match actions.lock.

## Source and test checks

- Compared the README and API snapshot with the sole export, renderYaml, and the
  import.meta.main guard. The demo, help, usage errors, path separator, exact
  file output and error exits have distinct behavior. A direct probe with
  `<% return 42; %>` and `{}` reached the nonstring result guard and rejected
  with `Eta did not return rendered text.`
- The rejection helper fails on fulfillment. Mapping, sequence, empty output,
  invalid roots and distinct parse/render errors exercise separate cases. The
  import fixture checks silence. The file fixtures distinguish successful
  rendering, missing inputs, denied reads and malformed YAML.
- All 10 tests passed on Deno 2.9.9 using
  `deno test --cached-only --no-lock --allow-run=deno eta_test.ts` with the
  binary directory first on PATH. The five process tests await 11 launches (1 +
  1 + 4 + 1 + 4). No child sleeps or cancellation victims exist.
