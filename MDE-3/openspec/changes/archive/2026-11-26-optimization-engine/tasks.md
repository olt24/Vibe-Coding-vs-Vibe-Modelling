# Tasks

## 1. Model

- [x] 1.1 Add `enum Goal`, `OptimizationRequest`, `Suggestion`, the composition and the singleton `OptimizationService` to `models/Ftdt.umlp`; run `gradle :backend:build -x test` and the 63-byte schema check; verify the build succeeds, the schema check prints nothing and the generated command base classes exist

## 2. Computation

- [x] 2.1 Implement `RunVector`, `RunIndex`, `Optimizer` in `ftdt.opt`; verify with JVM tests for candidates (fixed g, ranges, one decimal, T and s copied), nearest runs (ties by ID, fewer than K, unfinished runs count), predictions (hand-computed means, energy per package 0 when packages 0), best per goal (ties to the earlier candidate), empty index (all 0, first candidate), reproducibility with a fixed seed
- [x] 2.2 Add a regular 20,000-entry test that times `suggest` under 10 s; verify it passes

## 3. Persistence and commands

- [x] 3.1 Hook `RunIndex` into `RunStore.createRun` and `finishRun` and add `OptimizationStore.loadIndex`; verify with a DB-backed test that creating and finishing a run updates the index and that loading from three stored runs gives three entries
- [x] 3.2 Implement `OptimizationStore`, the HWC commands `RequestSuggestions` and `DiscardRequest` and the Spring component `OptimizationStartup`; verify with tests: one request with three suggestions (one per goal), discard leaves nothing, unknown run creates nothing, leftover requests are deleted by the start-up cleanup, AC-9 values for a fixed g

## 4. Integration checks

- [x] 4.1 Run `gradle build -x testApp`, the schema check and the standing greps (no SQL, no `publish(` in service/ingest, `frontend/src` intact); verify all are clean

## Workflow follow-up

- [x] 5.1 Run the backend, jsweet and implementation reviewers, `/openspec-verify-change optimization-engine`, then archive and validate the specs
