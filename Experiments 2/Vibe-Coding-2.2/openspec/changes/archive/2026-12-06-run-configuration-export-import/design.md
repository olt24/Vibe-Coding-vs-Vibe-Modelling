# Design

## Context

The backend stores each run's configuration (chances 0 to 1, recovery in ms, actual seed) and `machineKeys` as sent, and its parser already applies SIM-9 and I-9 strictly. The UI has `validateForm`/`toRequest` for the form (speed presets only) and a details dialog with the loaded run.

## Goals / Non-Goals

- Goals: exact file format, round trip export then import, every rejection with a reason and no run started, no backend change.
- Non-Goals: importing several files, editing before starting.

## Decisions

1. **`run-config.ts`, pure.** `exportConfig(details)` builds the 13-key object; `exportFileName(name)` is the run name plus `.json` with characters not allowed in file names replaced by `_`; `parseImport(text)` returns `{ request }` or `{ error }`.
2. **Import checks.** The text must be JSON and an object. Types are strict (a string where a number is expected is refused). Missing keys take SIM-9 defaults (retries 2, red 1, blue 1, `COLOR_SORTED`, all else 0, false or empty, so the name is empty and refused and the recovery time 0). Speed must be an integer from 1; all other rules are those of the form (`validateForm`, whose speed rule is relaxed to "any integer of at least 1" for imports), plus: `packageOrder` exactly one of the two names; for a partial run `machineKeys` holds at least one key, each (trimmed) a known slot key and none repeated. Unknown keys are ignored. A full run ignores `machineKeys`.
3. **Request.** The imported values are sent as they are, with `machineKeys` as in the file (I-10); a seed of 0 asks the backend for a random seed.
4. **Export.** The details dialog builds the file from its loaded run: percentages are the stored chances times 100 rounded, recovery is ms divided by 1000, `machineKeys` is the stored string, the seed is the stored actual seed. The download uses a Blob and a temporary link. Nothing is sent to the server.
5. **Import UI.** A hidden file input behind an "Import configuration" button in the overview; the selected file is read as text, parsed, and either posted with `SimulationDataService.create` or its error shown in `import-error`. The input is cleared so the same file can be picked twice.

## Risks / Trade-offs

- A file with a machine key list for a full run is accepted unchanged; the backend ignores it for a full run.
- File names of runs with unusual names are sanitised, so the name in the file name may differ slightly from the run name.
