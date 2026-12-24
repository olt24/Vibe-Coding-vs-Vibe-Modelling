# Design

## Context

See proposal.md for motivation. The "Machine details view", "Colours", "Constants" and "UI-only computations" decisions of `PLAN.md` and Interpretation I-14 apply and are not repeated.

Observed:

- The single `GlobalStats` instance holds the health score (-1 while unknown) and both totals; the backend keeps it current. Nothing sets maintenance dates before step 18, so a running DTPS shows an unknown score.
- `registrationOrder` of a machine is its position in the machine configuration.
- `gui.common.MachineDetails` and `StateBadge` exist; `gui.monitoring.MonitoringOverview` shows how to open the details in a dialog.
- From step 06 (see the project notes in `AGENTS.md`): only parameters and domain objects read through them are observed; a helper may be used once per `.gui`; nested and loading values start empty.
- `MachineText.twoDecimals` counts hundredths in a 32-bit integer, in Java and in the transpiled code. It is wrong above about 21.4 million, which the CO2 total reaches after about 33 hours of a looping replay.
- `GemButton` declares a `routerLink` parameter (it turned out to be unused; see "Preview and link").

## Goals / Non-Goals

**Goals:**

- Every text and choice of the dashboard decided in plain Java that is tested on the JVM.
- One place for finding the machine of a details dialog, shared with the overview.

**Non-Goals:**

- Setting maintenance dates; charts or history of the values; any change to model or backend.

## Decisions

**Parameters.** `gui.dashboard.Dashboard(List<GlobalStats> stats, List<MonitoringMachine> machines, boolean detailsOpen, String selectedTopic)`. Both lists are loaded and subscribed by the page itself. `GlobalStats` is taken as a list although there is exactly one, because a parameter of a single domain object can become part of the route. Helpers answer for an empty list (nothing loaded yet) with empty texts.

**Logic in `gui/logic`.** `DashboardText`: health text, health band (none, good, fair, poor) with its word, grams and kilowatt-hours. `UiConstants`: `PREVIEW_COUNT`; the band limits are named there too. `MachineOrder` gains the first N machines in registration order and the machine of a topic (none or one); the overview uses the latter instead of its own loop.

**Large numbers.** `twoDecimals` counts hundredths in a `long`, which both sides hold exactly far beyond any total DTPS can reach; the transpiled integer division is checked. Alternative: `String.format` or `toFixed` through `@jsweet.lang.Replace`; rejected, as the JVM tests would then not test what runs in the browser.

**Health score display.** The percentage or `N/A` is one text. Beside it, one `@guard` branch per band, each with its own instance name (the "Colours" decision), shows the band as a coloured badge with its word (`Good`, `Fair`, `Poor`); an unknown score has no badge. Alternative: the percentage repeated inside each branch; rejected, as the one-use rule for helpers would need four identical methods. The three band colours are `light-dark()` pairs in `styles.scss`, set with `color-scheme` on the band element only, like the state badges.

**Strip.** One `GemButton` per machine in line order holding name, `StateBadge` and, only while the machine is RUNNING, the text `Active`. The style highlights an entry that contains that text. Alternative: two buttons behind a guard; rejected, as it repeats content and needs two click methods.

**Preview and link.** The preview is a list of name and `StateBadge`, not clickable, followed by a `GemNavItem` that targets the monitoring overview, as the sidebar does. Revised in the browser check: the first choice, a `GemButton` with `routerLink`, does nothing, because the button's template does not use that parameter; a test of the parameter's value could not show this.

**Layout.** The figures and the strip are CSS grids. In a narrow window their minimum width squeezed the sidebar, so `styles.scss` keeps the navigation of `NavContainer` from shrinking and lets the content shrink, for every view.

**Dialog.** As on the overview: `selectedTopic` and `detailsOpen` are parameters, set in `init`; the panel style `detailsPanel` is global already. The dialog markup is repeated rather than moved into a component of its own, because passing the open state through a wrapper component would need two-way binding that has not been tried.

**Guard for the GUI sources (added while applying, outside the dashboard itself).** `frontend/build.gradle` copies `src/main/gui` aside before `setupFrontend` and puts back, with a warning, every file that is gone afterwards; the tasks that link or read the sources run after that. This holds whatever deletes during that task, and a file the user removed beforehand stays removed, as it is not in the copy. Tried first and rejected: removing the link `build/app/hwc` before `setupFrontend`. It protected the files, but a `.gui` sync during `runApp` then broke the dev server, which did not notice the new link. Also rejected: only a backup around each build by hand, which protects nobody who runs Gradle directly. The deletion could not be triggered again on purpose (forced rerun, changed config file, start of `runApp`), so the guard has not been seen against the real fault; its restore step was tested with a throwaway file.

**Tests.** JUnit for `DashboardText` (including large totals and the band limits) and the new `MachineOrder` methods. `SimulatedGUI` tests with `DtpsMockTestSetup`, changing values on the backend and reading them on the client: N/A, the three bands and their guards, totals, strip order, active mark, selection, preview order.

## Risks / Trade-offs

- [Found while applying: two Gradle runs that executed `setupFrontend` removed hand-written GUI sources (first `MachineDetails.gui`; then it, the dashboard folder and the overview's style file). `build/app/hwc`, inside that task's output folder, is a link to the sources. What deletes through it, and why only some files, is not proven] → See the decision "Guard for the GUI sources". The lost files were restored and checked (generated output byte for byte the first time, checksums the second); until the sources are committed, builds of this change are followed by a check that no GUI source disappeared or changed.
- [Found while applying: after a change only in `gui/logic`, `sync_gui2java2ts` reports the transpile step up to date and leaves the old TypeScript] → Rerun it with `--rerun`, or build clean, before checking in the browser.

- [The bands cannot be produced in the running application before step 18] → Tested with set scores in `SimulatedGUI`; their colours are measured in the browser by giving the rendered element each band's class.
- [Helpers that read the first element of a list might not register the object they read, so values would not redraw] → Totals are checked live with the replay; the generated code is checked for the registration.
- [`:has()` for the active highlight needs a current browser] → The `Active` text does not depend on it.
