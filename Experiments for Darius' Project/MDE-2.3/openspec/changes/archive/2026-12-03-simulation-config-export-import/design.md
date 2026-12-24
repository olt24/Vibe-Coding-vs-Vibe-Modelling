## Context

Runs keep their configuration (`SimConfig`), and `startSimulation` takes all parameters as scalars. The form checks live in `gui.logic.RunForm`; `dtps.runs.RunRequest` guards the action. The browser needs file access, for which MontiGem has no component. `PLAN.md` decides: two `gui.common` components with TypeScript HWC only, export JSON built as text in Java, import parsed with `JSON.parse` behind a `@jsweet.lang.Replace` method whose JVM body a test subclass provides.

## Goals / Non-Goals

**Goals:** export, import, the workpiece limit.

**Non-Goals:** schedule export (step 15, which reuses the download component), comparison (step 14).

## Decisions

### Components
`FileDownloadButton(String fileName, String content)` shows "Export" and, on a click, downloads the content through a Blob and a temporary link. `FileUploadButton(Event<String> fileRead)` shows "Import", opens a file input and passes the file's text on. The input is created anew for every pick, so the same file can be picked twice. Neither has a Java HWC.

### Writing the file
`gui.logic.RunConfigFile` builds the text key by key with its own string escaping, and the file name.

### Reading the file
The only browser-specific part is one method that returns the members of a JSON object as key, type and value text, or nothing if the text is no JSON object. Everything else (defaults, types, ranges, slot keys) is plain Java and tested on the JVM with a parser provided by a test subclass. The values fill a `RunForm`, whose checks are reused; the form accepts any whole speed from 1 when it comes from a file.

### Where the pieces sit
Export sits beside stop and restart in the run details. Import sits on the overview page, above the list, with its own message.

### Workpiece limit
At most 100,000 red and 100,000 blue workpieces, as a constant on both sides, tested to be equal. Each slot holds one small object per workpiece; at the limit six slots hold 1.2 million. The alternative, a batch computed on demand, would change the engine and the seeded shuffle for a use the line never needs. The decision was delegated by the user and is recorded as I-29 in `PLAN.md`.

### A parser result that is never null
A `null` list returned by the replaced method reaches the transpiled caller as an empty one. The method therefore marks a JSON object with a first entry and returns an empty list otherwise (seen in the browser).

### The generator tracks the hand-written Java
`gui2java2ts` did not declare `frontend/src/main/java` as an input, so a change of Java alone left the old browser code in place. `frontend/build.gradle` now declares it.

## Risks / Trade-offs

- [A TypeScript-only component might be shadowed by generated code] → checked in the generated app and in the browser.
- [The JVM parser of the tests differs from `JSON.parse`] → AC-12 and a non-JSON file are checked in the browser, with files of several shapes.
