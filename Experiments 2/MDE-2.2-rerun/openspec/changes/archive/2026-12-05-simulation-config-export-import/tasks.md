# Tasks

## 1. File content

- [x] 1.1 `gui.logic.ConfigFile`: export text with escaping, file name, reading with defaults and checks

## 2. View

- [x] 2.1 TypeScript components `FileDownloadButton` and `FileUploadButton`
- [x] 2.2 `RunExport` in the run details and `RunImport` on the overview

## 3. Tests

- [x] 3.1 Exact export keys and values, escaping, file names
- [x] 3.2 Every default, every rejection, and the round trip by command
- [x] 3.3 Describe export and import in the README and extend the stylesheet or source checks for the new files

## 4. Verification

- [x] 4.1 `gradle build -x testApp` passes and the GUI sources are intact
- [x] 4.2 Backend and UI start; AC-12 in the browser with a real download and file choice; a non-JSON text file creates no run
- [x] 4.3 Run the jsweet-reviewer and implementation-reviewer checks over the changed files
