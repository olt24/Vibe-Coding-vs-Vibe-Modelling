# Tasks

## 1. Computation

- [x] 1.1 `ftdt.opt`: `RunVector`, `RunIndex`, `Optimizer`, `Goal` results (D1–D3, D6)
- [x] 1.2 Model: `Goal`, `OptimizationRequest`, `Suggestion`, `OptimizationService`; schema check

## 2. Backend wiring

- [x] 2.1 `OptimizationStore`: filling the index at start-up, creating and discarding requests, leftovers; `RunStore` keeps the index (D4)
- [x] 2.2 Commands for the two service methods (D5); record the return value in PLAN.md

## 3. Tests and verification

- [x] 3.1 Computation tests: candidates and fixed values, fixed seed, nearest runs and ties, predictions, goals, empty index, 20,000 entries under 10 s
- [x] 3.2 Database tests: index after restart and after finishing, request, unknown run, discard, leftovers
- [x] 3.3 `gradle build -x testApp` passes
- [x] 3.4 Measure filling the index with 20,000 stored runs; request suggestions over the running backend
