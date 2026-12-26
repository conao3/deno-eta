# CI execution time

One documented opportunity in `.github/workflows/ci.yml`. The test step
type-checks eta_test.ts and its static import eta.ts. Omitting the standalone
check preserves that coverage while this import remains in place.

Codex Cloud, Deno 2.9.9, seconds of process wall time. Each trial starts with a
fresh DENO_DIR containing only the populated remote module cache. Three
check-plus-test trials precede three test-only trials. Queue time, dependency
downloads and setup are excluded.

| Commands         | Trial 1 | Trial 2 | Trial 3 | Median |
| ---------------- | ------: | ------: | ------: | -----: |
| Check            |  1.9335 |  1.8241 |  1.4369 | 1.8241 |
| Test after check |  2.6024 |  3.1707 |  2.9114 | 2.9114 |
| Combined         |  4.5359 |  4.9948 |  4.3483 | 4.5359 |
| Test alone       |   3.996 |   4.198 |   4.722 |  4.198 |

Observed median saving of 0.3379 s per job. The ranges overlap and the sample is
small. Keep the workflow unchanged pending runner measurements.

```sh
deno check --cached-only --no-lock eta.ts eta_test.ts
deno test --cached-only --no-lock --allow-run=deno eta_test.ts
```

PR concurrency cancels superseded runs. The job timeout is 15 minutes. The cache
step populates dependencies within the job. No explicit cross-run module cache
is configured. No measured net saving for restoring one. No Nix, Cargo, job
throttling, tool compilation or duplicate build steps. Both actions use release
tags matching actions.lock. No lock update needed.
