# Proposal

## Why

The quality requirements can only be checked on the complete system: speed with many stored runs (PER-4, PER-5), no hand-written SQL and configuration from the environment (SEC-2, SEC-3), a first-time user's path (USE-1), tolerance of malformed messages (REL-1) and the acceptance table AC-1 to AC-9. This last step checks them, keeps the checks as tests where a test can hold them, and changes code only where a check fails.

## What Changes

- A `slow` test seeds 20,000 stored runs through the generated builders and measures the optimization request (index load plus `requestSuggestions`, at most 10 s) and the first page of `RunList`, the data of `RunCompare` and the load of one `RunView` (each at most 3 s).
- A source rule test keeps the SEC-2 and SEC-3 checks: no JDBC or SQL statements and no hard-coded credentials in `backend/src/main/java`.
- A first-use test walks the USE-1 path on the pages (navigation, Start, Stop, Open results) and counts the clicks.
- Checks on the running system, recorded in the design: USE-1 in the browser, REL-1 with `mosquitto_pub` while the replay runs, AC-1 (done with the compose system in step 23), the AC-5 run through the user interface at s = 50, speed independence at another speed, and a stopped run.
- The acceptance table: each of AC-1 to AC-9 is tied to the named test classes that check it, and all of them are run.
- Code changes only where a check fails.

## Capabilities

### New Capabilities
- `scale-and-usability-check`: the checks of the quality requirements on the complete system and the tests that keep them.

### Modified Capabilities

(none)

## Impact

- New tests only (`frontend/src/test/java/gui/ScaleSlowTest.java`, `FirstUsePathTest.java`, `backend/src/test/java/ftdt/SourceRulesTest.java`); product code changes only if a check fails (listed in the design).
- Covers PER-4, PER-5, USE-1, SEC-2, SEC-3, REL-1, AC-1 to AC-9.
