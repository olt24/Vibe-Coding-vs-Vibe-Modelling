# Proposal

## Why

SRS OPT-1 to OPT-5 ask for parameter suggestions for three goals (most packages per hour, least energy per hour, least energy per package), computed by the backend from the stored runs (OPT-3, steps 1 to 4), with g and any of the six m optionally fixed at the run's values. This step builds the computation and the commands that create and discard a request with its suggestions; the user interface follows in step 22. The computation has to be reproducible with a fixed random seed (SIM-11) and has to finish in under 10 seconds with 20,000 stored runs (PER-4).

## What Changes

- Plain Java in `ftdt.opt`: `Optimizer.suggest` (1000 random candidates, the K = 5 nearest stored runs per candidate by Euclidean distance with ties by ascending run ID, predictions as means over those runs, the best candidate per goal with ties to the earlier one), `RunVector`, `RunIndex` (in-memory list of the stored runs' vectors and results, loaded at start-up and updated when a run is created and finished) and the result type.
- Model: `enum Goal`, `class OptimizationRequest` and `class Suggestion` with the composition `req → suggestions`, and the singleton `OptimizationService` with `requestSuggestions(...)` and `discardRequest(requestId)`.
- Backend commands `RequestSuggestions` (creates one request with exactly three suggestions, one per goal; an unknown run creates nothing and logs) and `DiscardRequest` (deletes the suggestions and then the request); start-up deletes all leftover requests.
- Tests, among them the reproducibility with a fixed seed, AC-9 (fixed g, T and s kept, m in [0.5, 2.0] with one decimal), an empty index, and PER-4.

## Capabilities

### New Capabilities
- `optimizer`: the computation of suggestions (OPT-3).
- `optimization-requests`: the stored requests and suggestions and their commands.

### Modified Capabilities

None.

## Impact

- `models/Ftdt.umlp` (schema check; development database must be deleted).
- Backend: `ftdt.opt.*`, `RunStore`, `ftdt.service` (index loading, request store), `ftdt.commands.RequestSuggestions/DiscardRequest`, `FtdtServerApplication`.
- Covers OPT-3, SIM-11, PER-4, AC-9.
