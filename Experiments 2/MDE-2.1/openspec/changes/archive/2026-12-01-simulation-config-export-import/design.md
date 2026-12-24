# Design

## Context

See proposal.md. The "File download and upload", "JSON and CSV" and "UI-only computations" decisions of `PLAN.md` and Interpretations I-22 and I-23 apply and are not repeated.

Observed:

- The form's helper `SimulationForm` already checks the texts of the fields and names each problem, but it limits the speed to the presets; I-23 accepts any whole speed of at least 1 from a file. The start call (`SimulationService.executeStartSimulation`) and the backend accept any speed of at least 1.
- A run keeps its configuration as data: `SimConfig` holds the chances as 0 to 1, the recovery time in ms and the seed that was used; the run holds `name`, `fullSimulation` and `machineKeys` (empty for a full run). Chances typed as whole percentages divide and multiply back exactly after rounding.
- Raw TypeScript is the extension point for browser APIs: a hand-written `.ts` file extends the generated component class of a `.gui` component and may reuse its generated `config`; an empty Java HWC for the same component would shadow it. `@jsweet.lang.Replace` swaps a Java method body for native code, and its Java body must be empty.
- A generated method that the `.gui` file names but nobody implements exists as an empty method in the generated Java base class; a page's own Java class overrides it.
- Browser file access is not available to JSweet-safe Java: `Blob`, an `<a download>` and a file input are DOM APIs.

## Goals / Non-Goals

**Goals:**

- Export and import whose texts, defaults and checks are plain, JVM-tested Java; only the browser's file access is TypeScript.
- A refused file never starts anything and always says why.

**Non-Goals:**

- A drop zone, several files at once, CSV or schedule files (step 15), changing the model or the backend.

## Decisions

**One helper, `SimulationConfigFile`, in `gui/logic`.** It builds the export text and file name from a `Simulation` and turns a parsed file into either a start (the 13 arguments of the command) or a list of messages.

- *Export*: the 13 keys in the order of SRS Table 3.3, written as text by hand with correct string escaping (backslash, quote, and control characters as `\n`, `\r`, `\t` or `\u00XX`), numbers from the run: the percentages are `round(chance × 100)`, the recovery time is `ms / 1000`, the seed is the configuration's, `allMachines` is `fullSimulation`, `machineKeys` as stored. The file name is the run's name with each of `\ / : * ? " < > |` replaced by `_`, plus `.json`.
- *Import*: the file's text is parsed once, in the browser, by `JSON.parse`. So that the logic is plain Java, a small method with `@jsweet.lang.Replace` turns the parsed value into a flat list of text triples (key, kind, text) with kind `s`, `n`, `b`, `null` or `o` (a nested value), and `null` itself when the value is not a plain object or the text is not JSON; the Java body is empty as the rules require, and tests provide their own implementation in a subclass that reads the same triples from a small set of cases. The Java helper then works on the triples only.
- *Rules* (I-23): a key that is absent or `null` takes its default; a value of the wrong kind, a non-integer, a number outside its range or an unknown slot key is refused with a message that names the key; extra keys are ignored. The checks are those of `SimulationForm` (name not blank, chances 0 to 100 with its own message above 100, counts, retries, recovery time and seed in range, at least one workpiece, order one of two names, a partial run with at least one machine) except the speed, which only has to be a whole number of at least 1. Machine keys are split on commas, trimmed, checked against the six slot keys and sent in line order, each once; for a full run they are ignored and sent as empty. The file's text is limited to a length that cannot be a configuration (for example 100,000 characters) so that a wrong file is refused at once.

**Two reusable components in `gui.common`, in TypeScript.** `FileDownloadButton(fileName, content, label)` creates a `Blob` of the content with type `application/json`, a temporary object URL and a link with `download` set to the file name, clicks it and releases the URL. `FileUploadButton(label, fileRead)` shows a button that opens a hidden file input; when a file is chosen it reads it as text and sends the text to the page's event (`fileRead`, a MontiGem consumer: `.accept(text)`), then clears the input so the same file can be picked again. Each is a `.gui` component with a raw `.ts` HWC that extends the generated component and has no Java HWC. If the generator or the translator does not accept an implementation method that exists only in TypeScript, the fallback is a Java HWC class whose method has an empty body and `@jsweet.lang.Replace`, with the code in a `.ts` file next to it; the task records which was needed.

**Where they go.** `RunDetails` shows `FileDownloadButton` with the run's file name and export text, next to the other actions (always offered, for every state of the run). The overview shows `FileUploadButton` above the run list, with the messages of a refused file in the same list of lines the form uses. The page's handler for the file's text parses (the `@Replace` method lives in the page class, where a test subclass can replace it), asks the helper, shows the messages or starts the run by the same command as the form, with no change to what the form shows.

**Messages.** A refused file clears the form's old messages and shows its own, naming the problem: `The file is not a JSON object.`, `The name is blank.`, `The speed must be a whole number of at least 1.`, and the field messages of the form for the other keys, with the key's name in them.

**Tests.** Plain JVM tests for `SimulationConfigFile`: the export keys and order, escaping and round trip through the test parser, the file name, every default, every rejection (not an object, an array, a string, empty name, speed below 1, speed 3 accepted, chance 120, wrong types, null as missing, no workpiece, unknown key, partial without machine), extra keys ignored and an export–import round trip of the AC-6 configuration. Tests with `DtpsMockTestSetup` for the details (the file name and text offered for a run) and the overview (a refused file sends nothing, a good file sends the right arguments; a recording command handler, as in step 11). Browser checks: AC-12 with a real download and upload, and a text file that is not JSON.

## Risks / Trade-offs

- [A component that exists only as TypeScript may not build: the generated Java base class and the HWC `.ts` file must agree on the method the `.gui` file names] → this is the first task, built before anything depends on it; the fallback above is named.
- [`JSON.parse` differs from the JVM test parser in edge cases] → the Replace method only converts a parsed value into flat triples, and the cases that matter (not JSON, an array, a string, a number, nested values, `null`) are listed and also checked in the browser.
- [An import file may hold a number such as `1e3` or `1.0`] → the kind `n` carries the text from `String(value)`: a value that is not written as plain digits is refused as not a whole number, which is the strict reading of I-23.
- [Downloads in a headless browser] → the browser check sets the download directory through the DevTools protocol and reads the file.
- [An old export of a run whose seed was drawn] → the export holds the drawn seed, so importing it repeats the run, as SIM-8 wants.

## As built

- The two file components are `.gui` components with raw `.ts` HWC and no Java HWC, as planned; no fallback was needed. Each `.ts` overrides the generated empty method that the `.gui` file names and returns a function.
- `@jsweet.lang.Replace` replaces the method body, not a call: `JsonFlat.flatten` carries the body of the browser parse (a `String[]` of triples), and the page's `flattenJson` wraps it so a test subclass can replace it.
- Control characters other than tab, line feed and carriage return become spaces in an exported name, so the file is always valid JSON.
