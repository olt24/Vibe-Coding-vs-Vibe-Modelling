# Design

## Context

Step 13 writes the run state to the singleton `SimulationService` (`runActive`, `activeRunId`, `statusMessage`, `elapsedSimSeconds`, `totalSimSeconds`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents`, `lastEndedRunId`, ...) about every 250 ms. Step 14 showed that the singleton can be a page parameter and stays reactive in the real application. The framework has no progress bar component. Lessons that apply: helpers called from a `.gui` are instance methods, return wrapper types, widths must be `.gui` parameters (inline widths of the framework win over `.scss`), and a `.gui` cannot call one helper several times with different literals. See proposal.md for the motivation.

## Goals / Non-Goals

**Goals:**
- Run activity visible on every page and in full size on the Simulation page.
- A button to the results that step 18 can switch on without touching the banner layout.

**Non-Goals:**
- The results page itself (step 18), run lists, package tracking (step 16).

## Decisions

**D1: The singleton is passed down as a parameter.** Components do not load singletons themselves. `Monitoring` and `Simulation` get/hold a `SimulationService simulationService` page parameter and pass it to `NavContainer(content, simulationService)`, which passes it to `RunBanner(simulationService)`. Every future page that uses `NavContainer` must pass it too.

**D2: One progress block, two sizes.** `RunProgressBlock(simulationService, barHeight, barWidth)` shows the figures and a bar; the banner uses a small height, the Simulation page a large one. The sizes are parameters because widths and heights set inline by the framework win over `.scss`.

**D3: The bar.** An outer `GemColumn` (the track, with a fixed width and the bar height) containing an inner `GemColumn` (the fill) whose width is a percentage string such as `"50%"` from a helper; colours in `.scss` with `light-dark()` fallbacks as in `LineSchematic.scss`.

**D4: `RunProgressLogic` (plain Java).** `percent(elapsed, total)` = elapsed × 100 ÷ total in whole numbers rounded down, 0 for total ≤ 0, clamped to 0..100; `formatTime(seconds)` as `mm:ss` with minutes not limited to 59 (negative becomes 0); the texts of the figures. Static methods are called only from Java; the `.gui` files call instance helpers of the HWC classes. The arithmetic is done with whole numbers (`long`) so that the result is exact.

**D5: Banner states.** Active (`runActive`): "Run <activeRunId> is active" plus the progress block. Ended (not active and `lastEndedRunId` ≠ 0): "Run <lastEndedRunId> ended" plus the status message, until a new run starts; the message is derived from the singleton, so after a reload of the browser, and even after a backend restart (the singleton is stored), the banner shows the last ended run until a new run starts. Otherwise nothing. The states are selected with `@guard` on helpers returning `Boolean`.

**D6: Open results.** A `GemButton` with `routerLink` to `/gui/RunView/<lastEndedRunId>` inside a `@guard(resultsAvailable())` where `resultsAvailable()` returns false in this step; step 18 changes it to true.

**D7: Tests.** `RunProgressLogicTest` (percentage rounding, clamp, total 0, time format) and SimulatedGUI tests: set `runActive`, elapsed 150 and total 300 in the backend context, then in the client context the banner texts and the percentage 50 on both `Monitoring` and `Simulation` (the page gets the backend's singleton through `setSimulationService`, because the mock transport cannot load singletons), the ended state, the hidden button, nothing shown without a run. A browser check with puppeteer: a run of 5 simulated minutes at s = 20 shows a growing bar and the banner on both pages until it ends.

## Risks / Trade-offs

- [Every page has to pass the singleton] -> one parameter, documented; a page that forgets it shows no banner and the compile of the `.gui` fails because the parameter is mandatory.
- [Inline sizes of the framework win over `.scss`] -> sizes are `.gui` parameters (D2).
- [The banner after a run stays until a new run starts] -> acceptable for this step; recorded as an assumption.
- [GUI source files were once deleted by Gradle when `runApp` and `bootRun` were started at the same time] -> keep a backup copy while working, start the backend first and the frontend alone.
