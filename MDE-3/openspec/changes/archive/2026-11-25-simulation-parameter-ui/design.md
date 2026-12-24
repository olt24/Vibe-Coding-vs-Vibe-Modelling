# Design

## Context

Pages live in `frontend/src/main/gui/gui/*.gui` with co-located `.scss` and HWC Java in `frontend/src/main/java/gui`. Frontend Java is transpiled by JSweet (no streams, `List.of`, `java.io`; doubles and enums do not print like in Java). The run control singleton `SimulationService` offers `executeStartRun(...)` and `executeStopRun()` and synchronised status attributes. The existing pages (`Monitoring`, `MachineBox`, `LineSchematic`) show the patterns used here.

## Decisions

- **Structure.** `gui.Simulation` (page, inside `NavContainer`) uses the component `gui.SimulationParameterForm`. A plain class `SimulationFormRules` holds parsing, range checks and formatting; it is JSweet-safe and unit tested in the JVM.
- **State.** Eleven `?String` entries (days, hours, minutes, speed, interval, six multipliers), declared with their defaults in the form's header and as two-way bound page parameters. Text, not numbers, because inputs deliver strings and validity must be judged on what the user typed. The form's defaults are its initial values; another page prefills by giving different initial strings (step 22). State is page-local, nothing is stored.
- **Parsing without exceptions.** Integers are digit strings; decimals have optional one digit after `.` or `,`. A hand-written parser returns null for anything else, because `Integer.parseInt` failure handling differs under JSweet.
- **Validation.** One function per field returns an error text or null, with the same limits as the backend (`RunRequest`). The form shows the first problem in one message line and the page disables Start while there is any; the backend still validates and its rejection text arrives in the status message.
- **Derived values.** T = days × 1440 + hours × 60 + minutes in minutes; real seconds = T × 60 ÷ s, shown as an integer when exact, otherwise with one decimal. Both show a dash while the input is invalid.
- **Restore defaults.** One click handler in the form sets all eleven entries through the generated setters, which write back to the page through the two-way binding.
- **Page.** The singleton is a plain page parameter `SimulationService simulationService` (the generator rejects a list of a singleton type: `0xTODO: List<SimulationService> is a list of a singleton type`). Start calls `SimulationService.executeStartRun` with parsed values; Stop calls `executeStopRun`. The status message comes from the singleton; the run text says whether a run is active (full progress is step 15). Start is disabled by a helper `isStartDisabled()` (`Boolean`), Stop by `isStopDisabled()`.
- **GUI rules.** Named parameters only, instance names on everything styled, no overloaded helpers, positive guard helpers, no `style`/colour parameters; `.scss` uses theme custom properties. A new `.scss` needs a GUI sync and the `runApp` junction guard of `AGENTS.md`.
- **Tests.** JVM tests for the rules; component tests (`page.init()` called) for T, real duration, defaults, restore, prefill; page tests for button states, status message and a real start through the command in the mock backend; a browser check against a running backend (defaults, changed minutes, restore, a started run in the database).

## Findings during apply

- **Singleton in the mock.** The generated mock manager only hands a client its singleton while its static `dummyProvider` is set (its optional lookup of a singleton otherwise answers empty), and the provider also makes it invent runs and fail on their mandatory parts. The page tests therefore set the provider through a small test helper in package `ftdt` only while the page initialises; the client keeps the singleton afterwards.
- **Transpiler rules found by the real build, not by tests.** `Boolean.valueOf(...)` is not available in the transpiled TypeScript (the `BooleanHelper` module is missing; `.booleanValue()` is fine, `Monitoring` uses it), so helpers return plain boolean expressions autoboxed to `Boolean`, as `MachineBox` does. An anonymous `Consumer` that calls the async generated command is emitted as a non-async arrow function and breaks (`await` outside async); a Java lambda is emitted as `async (v) => ...`, and the generated event dispatch awaits the handler factory, so the click handlers are lambdas.
- **Dev server.** Overlapping `runApp` restarts left a second `ng serve` behind and produced misleading "could not resolve AppGemRouting" errors; stopping this project's node processes (only those) and starting once cleanly fixed it.
- **Styling.** `gem-text-input` and rows default to the full width, so the form fixes the input widths; the theme variable `--color-error` is not defined in this app shell, so the error colour has a fallback.

## Risks / Trade-offs

- [Two-way binding through the component] → verified in the browser, not only in tests, because simulated tests bypass the generated bindings.
- [Singleton as page parameter] → if it is not loaded yet the page shows "Run control is not available." and Start stays enabled only for valid input.
- [`runApp` deleting hand-written sources] → junctions are removed before every start and a copy of `frontend/src` is kept.
