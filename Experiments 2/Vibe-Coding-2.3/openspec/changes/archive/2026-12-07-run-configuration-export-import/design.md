# Design

## Context

See proposal.md - Why. `SimulationRequestParser` already validates a configuration for `POST /api/simulations`, with speed defaulting to 1. `SimulationService.restart` already rebuilds a `RunConfig` from a stored run. `PLAN.md` fixes the file format and that the UI posts the file unchanged to the backend, which does all checks.

## Goals / Non-Goals

**Goals:** export and import with one place for validation.

**Non-Goals:** importing several files at once; any change to the start request.

## Decisions

- **Reuse the parser**: `parseImport(JsonNode)` differs from `parse` in two ways: a missing speed is 0 (so it is rejected), and a key of Table 3.3 that is present with null is refused (null is not a missing key; I-9 wrong type). Everything else is shared.
- **Reading the upload**: the controller takes `byte[]` and parses with `FAIL_ON_TRAILING_TOKENS`. Bytes avoid the ISO-8859-1 default Spring applies to `text/plain`, which would garble names; Jackson detects the UTF encoding and skips a byte order mark.
- **Export**: `configOf(SimulationView)` is extracted from `restart` and used by both. The JSON is written from a `LinkedHashMap` in Table 3.3 order, pretty-printed. The response sets `Content-Disposition: attachment` with a UTF-8 file name.
- **Download in the UI**: a plain link to the export URL with the `download` attribute; the browser takes the server's file name. Alternative (fetch and build a Blob) rejected as more code for the same result.
- **Import in the UI**: a hidden `<input type="file">` behind a button; `file.text()` is posted as the body; the input is cleared afterwards so the same file fires again.

## Risks / Trade-offs

- [A recovery time above 2147483 s is refused, because it is stored in ms as a 32-bit value] → existing limit of the start request, unchanged.
