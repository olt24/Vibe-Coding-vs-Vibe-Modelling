# Design

## Context

The twin and activity data reach the frontend as synchronised domain objects. A page parameter of type `List<DomainType>` is loaded and subscribed automatically (step 02 found this on the `Start` page), and frontend Java is transpiled so that list accessors become `async`; the generator handles that for helpers called from `.gui`. Domain types are imported with the diagram name (`import Ftdt.X;`). `GemCard` has no click event, `GemButton` has `leftClick` and accepts content, `GemDialog` is opened through a two-way boolean, and `GemTimeSeriesChart` takes `TimeSeriesData` built with chart builders (their builders extend the data type, no `build().get()`). The transpiled `LocalDateTime` getters returned UTC-based hours in step 02, so no absolute time is shown. The earlier loss of `Start.gui` is why a backup of the sources was taken before this step.

## Goals / Non-Goals

**Goals:** a readable live overview, a chart of recent activity per machine, full details on demand, updates within 1 second, JSweet-safe code.

**Non-Goals:** the schematic (step 08), simulated twins and the source switch, absolute timestamps, state colours (step 08).

## Decisions

- **Page parameters:** `Monitoring(List<SortingLineTwin> …, List<VacuumGripperTwin> …, List<ConveyorBeltTwin> …, List<MultiProcessingTwin> …, List<HighBayTwin> …, List<ActivitySample> activitySamples, ?boolean detailsOpen = false, String selectedMachine = "")`; the lists load and update by themselves, `detailsOpen` is the dialog's two-way state.
- **Layout:** `NavContainer` with a column: header row (title "Monitoring" and the label `Source: Live`), a wrapping row of cards built with `@iterate(String name : getMachineNames())` inside its own row (parser rule), and one `GemDialog` for the details. Each card is a `GemCard` (title = machine name) wrapped in a `GemButton` whose `leftClick = openDetails(name)`, which gives the whole card a click target. Alternative (click only on the title) rejected: MON-3 says "clicking a card".
- **Helpers in `Monitoring.java`** (`@Component`, extends `MonitoringTOP`, JSweet-safe, no streams): `getMachineNames()` (process order), `getStateText(name)`, `getSummaryText(name)`, `getChartData(name)`, `getDetailLines()` (for `selectedMachine`), `openDetails(name)`. Lookups go through the five twin lists with plain loops, as the old `Start` HWC did, which is replaced by this class.
- **Summary text per type:** sorting line `conveyor on, colour RED, branch MIDDLE`; vacuum gripper `rotation 124.7°, height 54 mm, forward 124 mm`; conveyor belt `forward yes, running no`; multi-processing `gripper TURNTABLE, oven sensor yes, compressor off`; high bay `horizontal 0, height 0, conveyor idle`. Numbers are formatted by hand (tenths via `Math.round`) so the JVM and the transpiled code print the same text.
- **Detail lines:** `name: value` strings, one per attribute of Table 3.1 of the machine's type, preceded by the `state` line; booleans as `true`/`false`, enums by name written out through comparisons (transpiled enums print as numbers).
- **Chart data:** samples of the machine from `getActivitySamples()` ordered by `gemId` (grows with creation), only the newest 60, one point per sample with value 1.0 or 0.0, in one `TimeSeries` named "running" with a fixed identifier and the project's blue; kept in a per-machine cache keyed by a fingerprint of the sample ids and flags, so the same object is returned while the samples are unchanged. A first browser run showed that this matters: the chart component redraws its animated SVG at every change of its input, the backend adds and deletes one sample per machine every second, and six charts then used 45 to 90 percent of one core (and froze the page when new objects were built on every cycle). After a change a new object is therefore built at most once per 5 seconds per machine (about 20 percent of a core measured; 10 seconds gave 11 percent). The card texts are not throttled. The chart uses `viewPort = "60p"`, `hideLiveDataToggle = true` and a small height (this framework version has no `chartType` parameter, unlike the component catalog skill; the default style is used). Sample values at one-second spacing make transitions look like steps; extra duplicate points were rejected because they would break the 1:1 sample-to-point rule.
- **Navigation and routing:** `NavContainer` entry "Monitoring" replaces "Home"; `AppGemRouting.ts` redirects `""` to `gui/Monitoring`; `Start.gui`, `Start.java` and `StartTest` are deleted.
- **Styling:** a co-located `Monitoring.scss` with instance names for the card row and card size, theme custom properties only; created after the page, followed by a sync run.
- **Tests:** SimulatedGUI tests with `page.init()` for order, state text, summary, chart data (values, 60 limit, per machine), details per type, click opening the dialog, and backend-to-client change propagation; browser checks with Puppeteer for rendering, click and live update; a five-tab latency measurement with a persistent publisher connection so that the publish overhead is not measured.

## Risks / Trade-offs

- [`Start.gui` loss repeats] → Sources are backed up before the step; the build is re-run after generation.
- [A helper called per card per change-detection cycle is slow] → Lists hold at most 360 samples and six twins; helpers are loops over small lists.
- [Transpiled helper returns differ from the JVM (enum printing, number formatting)] → Hand-formatted numbers, enum names by comparison, verified in the browser as well as in the SimulatedGUI test.
- [Charts keep the browser busy] → Cached input object and a 5-second rebuild limit; measured with the page idle (script time per 10 s window).
- [Ghost or duplicate chart lines] → One series with a fixed identifier per chart; verified visually in the browser run.
- [PER-2 measured with 5 tabs on one host] → Measured with a script, 95th percentile reported.
