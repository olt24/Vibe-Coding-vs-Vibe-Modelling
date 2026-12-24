# Tasks

## 1. Optimizer

- [x] 1.1 Create `RunVector`, `IndexEntry`, `RunIndex`, `SuggestionResult`, `Objective` and `Optimizer` in `ftdt.opt` (D1 to D4). Verify: `gradle :backend:compileJava` passes.
- [x] 1.2 Write `OptimizerTest` (D8): reproducible with a fixed seed, AC-9, empty index, ties, fewer than K, fixed m, and the regular 20,000-entry test (PER-4). Verify: the tests pass.

## 2. Model, index, commands

- [x] 2.1 Add the model (D6); run `gradle :backend:build -x test` and the 63-byte schema check. Verify: the build passes and the check prints nothing.
- [x] 2.2 Hook the index into `RunStore` and create `RunIndexLoader` (D5). Verify: index tests pass.
- [x] 2.3 Create `OptimizationStore`, the commands `RequestSuggestions` and `DiscardRequest`, and the start-up calls (D7). Verify: `gradle :backend:compileJava` passes.
- [x] 2.4 Write the command, discard, clean-up and restart tests (D8). Verify: `gradle :backend:test` passes.

## 3. Wrap-up

- [x] 3.1 Start the backend once on a fresh database and check the log (index loaded, no errors). Verify: the backend starts; ports freed afterwards.
- [x] 3.2 Run `backend-reviewer`, `jsweet-reviewer` and `implementation-reviewer` over the changed code. Verify: no open findings, or open ones recorded with reason.
- [x] 3.3 Run `gradle build -x testApp` and the schema check. Verify: the build passes and the check prints nothing.

## Workflow follow-up

- Verify the change with `openspec-verify-change`, then archive with sync of the delta specs.
