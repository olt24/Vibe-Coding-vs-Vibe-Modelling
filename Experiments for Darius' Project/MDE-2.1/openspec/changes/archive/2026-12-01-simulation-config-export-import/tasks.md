# Tasks

## 1. File access in the browser

- [x] 1.1 Build `gui.common.FileDownloadButton(fileName, content, label)` and `gui.common.FileUploadButton(label, fileRead)` as `.gui` components with TypeScript HWC (Blob download; file input that reads a text and hands it to the event, then clears itself); if a TypeScript-only implementation does not build, use the fallback of the design and record it; verify with `gradle build -x testApp` and a throwaway check in the browser that a button downloads a file with the given name and content and the upload button hands a picked file's text to its event

## 2. The helper

- [x] 2.1 Add `SimulationConfigFile` to `frontend/src/main/java/gui/logic` (export text and file name, escaping, flat-triple import with defaults and every check); verify with JVM tests for the exact 13 keys and order, escaping, the file name, every default, every rejection, speed 3 accepted, extra keys ignored, and an export–import round trip including the AC-6 configuration

## 3. The pages

- [x] 3.1 Add the export to `RunDetails`; verify with a mock test that the file name and the text offered for a run are those of the helper and that the build passes
- [x] 3.2 Add the import to `SimulationOverview` (upload button, the `@Replace` parse method, messages for a refused file, the same start command as the form); verify with mock tests that a refused file sends nothing and shows its message, that a good file sends the right arguments, and that the build passes

## 4. Acceptance in the browser

- [x] 4.1 Verify in the running application that AC-12 passes (export the AC-6 run, import the file, the new run ends with 2 machines and 120 Wh), that a text file that is not JSON and each other refusal create no run and show a message, that a name with forbidden characters gives the replaced file name, and that the seven views open without browser errors and the backend log shows no new errors

## 5. Documentation

- [x] 5.1 Record the components, the helper and observed traps in the project notes of `AGENTS.md` and the state of the project in `README.md`; verify only the editable section of `AGENTS.md` changes

## 6. Integration checks

- [x] 6.1 Verify a clean `gradle build -x testApp` passes and leaves every GUI source in place

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
