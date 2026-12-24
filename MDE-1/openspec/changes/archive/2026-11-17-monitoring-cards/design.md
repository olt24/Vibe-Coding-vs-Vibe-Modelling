# Design

## Context

Steps 02 to 06 keep six live twins, snapshots and `ActivitySample`s up to date in the backend (see `live-twin-sync`). The frontend so far has only the temporary `Start` page, whose row logic is unit-tested with lists set directly on the page; it was never opened in a browser, and in the SimulatedGUI setup objects built in the backend context did not appear in the client context (client `getHighBayTwinList().size()` was 0, no error logged). This change builds the real page on top of that and must settle the propagation question.

Observed in the generated runtime: commands run synchronously in the server context (`CommandDirectCommunication`); a failed access or contract check returns a `NOT_AUTHORIZED`/`FAILED_TO_LOAD` result that the client reads as an empty list; the server `CommandManager` throws `IllegalStateException` if a command's participant id is not in its participant map. `GemCard` has no click event, `GemButton` has `content` and `leftClick`, `GemDialog` has a two-way `isOpen`, `GemTimeSeriesChart` takes builder-made `TimeSeriesData`.

## Goals / Non-Goals

**Goals:**
- A `Monitoring` page with six cards in process order, a chart per card, a detail dialog, all bound to synchronised domain objects (MON-1, MON-3, MON-4, PER-2).
- A SimulatedGUI test that shows a backend change reaching the client context, or a documented, justified fall-back.
- First real-browser check of the frontend.

**Non-Goals:**
- The line schematic (step 08) and simulated twins (step 17); the "Live" label is only a fixed text now.
- Any model, backend or build change, unless the spike proves one necessary.

## Decisions

**D1: Spike result (done).** Cause found: the generated test base class already runs `_init()` itself before every test. Our step 02 test called `_init()` again in its own `@BeforeEach`, so two backends and two clients existed, and client 0 was wired to the first (stale) backend; hence the empty lists and no push. Without the second call, client lists contain backend objects (`getHighBayTwinList().size() == 1`) and attribute changes made in the backend context are visible on the client object at once (state and height checked). The client list is loaded once and cached: an object created in the backend after the client loaded its list does not appear in it. Consequence for tests: never call `_init()` in a test class that extends the generated setups; create objects first, then `page.init()`. Twins exist from the start, so the cards are unaffected; the `ActivitySample` list changes all the time, and whether new samples reach an open page is checked in the real-browser run (task 3).

**D2: Page parameters are the bound lists.** `Monitoring` takes the five twin lists and `List<ActivitySample>` as page parameters, plus `?boolean dialogOpen` and `String selectedMachine`. The generated observers refresh list parameters when objects change. Alternative (one list of `MachineData`) rejected: the generated lists are per concrete type.

**D3: Helpers keyed by machine name.** The HWC holds the fixed process-order name list (as `Start` did) and helpers `stateOf(name)`, `summaryOf(name)`, `chartOf(name)`, `detailRows()`. They take data from the current page parameters on every call, build fresh lists, never change the bound ones, null-guard missing twins and samples, and stay light because they run on every change-detection cycle. Machine type is decided by which twin list contains the name, so no catalog (backend, erased) is needed in the frontend.

**D4: Card and click (decided).** `GemCard` has no click event, so each card has a "Details" `GemButton` in its title component next to the machine name (the wrapper-button variant was not tried). Each handler has a unique name, no overloads. Per-card state is the single `selectedMachine`; there is one dialog, not one per card.

**D5: Chart.** `GemTimeSeriesChart(viewPort = "60p", hideLiveDataToggle = true)` (this runtime version has no `chartType` parameter, so the default area style is used) with data from `chartOf(name)`: samples of that machine sorted by timestamp, last 60, value 1 if running else 0, one series with a stable identifier per machine. Builders (`TimeSeriesDataBuilder` and friends) extend the data types, so no `.build().get()`. A step series is approximated by the line chart; a ramp between 0 and 1 is accepted as cosmetic.

**D6: Dialog.** `GemDialog` with `isOpen` two-way bound to `dialogOpen`; content is name, state, timestamp and one row per Table 3.1 attribute from `detailRows()` (rows as strings `name: value`, in the type's attribute order). Dialog styling uses `::ng-deep` in the co-located `Monitoring.scss` because the dialog renders outside the page host.

**D7: Removal of `Start`.** `Start.gui`, `Start.java`, `StartTest.java` are deleted, the `""` redirect goes to `gui/Monitoring`, `NavContainer` entry "Monitoring" replaces "Home". The `live-twins` requirement about the start page is removed; the purpose line of that main spec is edited at sync.

**D8: Tests.** (a) Helper unit tests with directly set lists: order, summary per type, detail rows per type, chart (max 60, newest kept, 0/1, sorted, other machines excluded, empty), unknown state. (b) SimulatedGUI test with `page.init()`: six cards in order and a backend twin change changing card text in the client context (or, in the fall-back, the helper reacting to a changed list). (c) Manual run: Mosquitto (Docker, `MSYS_NO_PATHCONV=1` in Git Bash), `gradle :backend:bootRun`, `gradle :frontend:runApp` (port 4200), replay; a puppeteer script kept outside the project opens five pages, changes a twin, checks the text in every page within 1 s, clicks a card, lists attributes, saves screenshots.

**D9: JSweet findings.** Helper methods called from the page must be instance methods: `static` helpers get observer-registration arguments added by the transpiler and break the Angular build. A static helper must also not be called `name` (clashes with `Function.name`). The chart orders samples by `gemId` (ids grow with creation), not by comparing `LocalDateTime`s.

**D10: Chart churn found in the browser.** The first browser run froze a single tab (100,000 layouts in 80 s, one query took 57 s) although the unit tests passed. Without the charts the page was calm (5 layouts); the cause was the chart redrawing: the generated getter caches the helper result and re-runs it whenever an observed sample changes, and every machine gets and loses one sample per second. Fix: `getChartData` keeps one chart object per machine and returns it unchanged while the 0/1 pattern of the shown samples is unchanged, so an idle machine never redraws. Trade-off: while the pattern is unchanged the chart's time axis does not move. Result: about 25 ms of script per 2.5 s on an idle page, and five tabs with the replay running show every change within 0.8 s of each other (42 changes, median 0.58 s, measured with 100 ms polling).

## Risks / Trade-offs

- [Spike ends in the fall-back] -> the browser run is then the only proof of live propagation; state this in verify and archive notes.
- [Sample list changes about 12 times per second (6 inserts, 6 deletes)] -> keep helpers allocation-light; check the browser for churn; if bad, bind the chart data less eagerly.
- [Button wrapper around a card may style badly] -> fall back to a "Details" button (D4).
- [JSweet transpile limits] -> no streams, `List.of`, `java.io/nio`, threads; simple loops and `StringBuilder`-free string joins; `Boolean`/wrapper return types where `.gui` needs them; run `gradle :frontend:sync_gui2java2ts` after every `.gui` change.
- [Number formatting differs between Java and JS] -> format doubles with a small helper (one decimal) and test the helper in both the unit test and the browser run.
