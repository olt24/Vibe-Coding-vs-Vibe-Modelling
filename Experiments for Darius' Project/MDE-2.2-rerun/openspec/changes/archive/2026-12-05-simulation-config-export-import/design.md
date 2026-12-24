# Design

## Context

`RunDetails` shows one run; `SimulationOverview` holds the new-run form and the list. Runs start with the `StartSimulation` command, which accepts any speed of 1 or more and refuses what Table 3.3 does not allow. `PLAN.md` fixes the approach: two `gui.common` components as TypeScript HWC without Java HWC; JSON written as text in Java; import parsed with `JSON.parse` through a `@jsweet.lang.Replace` method, whose JVM body a test subclass provides.

## Goals / Non-Goals

**Goals:**
- All rules about the file's content as plain Java, testable on the JVM.

**Non-Goals:**
- Export of results, import of several files, comparison.

## Decisions

**`gui.logic.ConfigFile`** writes the JSON text and the file name, and turns a read file into either a problem message or the parameters of a run. Its one browser-only method, `readEntries`, uses `JSON.parse` and returns the members as a flat array of key, JSON type and value, or nothing if the text is not a JSON object; the test subclass does the same with Jackson.

**`gui.common.FileDownloadButton(fileName, content)` and `FileUploadButton(fileRead)`**: a plain button in a hand-written template, handled in TypeScript; downloading uses a Blob and a temporary link, picking a file a hidden file input. Each has its own hand-written template and stylesheet, as a generated template cannot be addressed reliably from the hand-written side of the source link.

**Composition.** `RunExport(run, config)` inside `RunDetails` computes name and text for the download button; `RunImport` on the overview handles the file's text, starts the run or shows the problem.

**Late parameters.** In the browser a component's domain parameters arrive after it is set up, so `RunExport` yields nothing until both are there and the download does nothing then.

**Checks for import** are their own: unlike the form, a file may carry any speed of 1 or more, and values have JSON types.

## Risks / Trade-offs

- First hand-written TypeScript in the project: the generator's handling of it and the template path are only proven by build and browser.
- The TypeScript and the `JSON.parse` body are not covered by JVM tests; the browser check covers them.
