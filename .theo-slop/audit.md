# Stage 1 audit

No deletion candidates or confirmed bugs in the six files listed in
`audit.json`. All ten runs passed, with a median wall time of 0.792 s.

- The five library tests check escaping, indexing, empty output, root validation
  and error classification. The rejection helper fails on fulfillment and checks
  the error type and message.
- Five process tests make eleven launches per run. Import, demo, both help
  flags, two usage errors, file output and four failure cases check exit status
  and both streams. Missing files and denied reads exercise distinct conditions.
- The helpers centralize assertions, permissions and error context. The demo is
  documented behavior. The output guard can reject a trusted template with an
  explicit nonstring return.
- No duplicated logic, redundant comments or fixed sleeps identified. The CLI
  children run to completion. No timeout victims require review.
