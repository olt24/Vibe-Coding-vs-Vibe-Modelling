# Design

## Context

`SimulationService` (step 13) has synchronised attributes `runActive`, `activeRunId`, `elapsedSimSeconds`, `totalSimSeconds`, `expectedPackages`, `generatedPackages`, `completedPackages`, `overheatingEvents`, `lastEndedRunId`, written by the runner about every 250 ms. `NavContainer` wraps every page. The step 14 findings apply: a singleton is a plain parameter (never a list), helpers return plain boolean expressions autoboxed to `Boolean`, event handlers are Java lambdas, no `style` or colour parameters, SCSS only by instance name, and a client in the mock only receives the singleton while a dummy provider is set.

## Decisions

- **Components.** `gui.RunProgress(SimulationService simulationService)` is the progress block; `gui.RunBanner(SimulationService simulationService, long dismissedRunId = 0)` wraps it for the banner and shows the ended message. `NavContainer` puts the banner above the page content. The Simulation page uses a second `RunProgress` instance, named differently, so the SCSS of the page makes it full size and the SCSS of the banner makes it compact (instance names are the only CSS hook).
- **Singleton access.** A component with a `SimulationService` parameter loads it itself in `init()` unless the parameter was set from outside (`initSimulationService` guarded by `_simulationServiceSetExternally`). Letting every component load it was tried first and failed in the browser: the generated client manager fetches a singleton with a command on first use and keeps the latest result, so components that start at the same time race, and the earlier ones keep a copy that no longer receives updates (the Simulation page showed "No run is active" while the banner was live). The singleton is therefore loaded once by the page and passed down: `NavContainer(SimulationService simulationService, content)` hands it to `RunBanner`, which hands it to its `RunProgress`; the Simulation page hands it to its own `RunProgress`. Every page that uses `NavContainer` declares the parameter and passes it.
- **Pure helper.** `RunProgressRules` (plain, JSweet-safe, no integer division): percentage = floor(elapsed × 100 ÷ total) limited to 0..100 and 0 if total is 0; time text "m min s s"; bar segments as a fresh list. Unit tested in the JVM.
- **Progress bar.** No linear progress component exists and inline styles are not allowed, so the bar is a row of 50 segments, each filled or empty by a guard, rendered from a fresh list on every update (never mutated in place); the filled count is floor(percentage ÷ 2). Fill and empty colours come from theme custom properties in the SCSS of the two instances.
- **States of the banner.** Active: "Run N is active" and the progress block. Not active and `lastEndedRunId` is not 0 and not dismissed: "Run N has ended", a "Dismiss" button (page-local state, the message returns when the user navigates to another page) and the "Open results" button. Otherwise nothing. The "Open results" button sits behind `@guard(isOpenResultsAvailable())`, a helper returning a constant `false` until step 18, and goes to `gui/RunView/<lastEndedRunId>` by the button's route link.
- **Tests.** JVM tests for the helper; component tests with `init()` (singleton set in the backend context, read in the client context: 50 %, minutes and seconds, package figures, bar count, ended message, dismiss, hidden results button, link text); a structural check that `NavContainer` and `Simulation` use the components; a browser check with a real 5-minute run at s = 20 that samples the banner on Monitoring and Simulation while it grows.

## Findings during apply

- **Stale singleton copy (found only in the browser).** See the singleton decision above: the first version let every component load the singleton and the Simulation page stopped updating while the banner stayed live. All unit tests were green, because the mock does not have this race. The page now loads it once and passes it down; `RunBannerPlacementTest` checks that every page using `NavContainer` declares and passes the parameter.
- **Mock singleton loading.** The mock only gives a client its singleton while a dummy provider is set, and the provider also makes it invent twins and runs while a page loads its lists. Tests therefore preload the singleton into the client with the provider on and switch it off before the page starts (`MockSingletons.loadSimulationServiceForClient()`); `MonitoringTest` needed this once `Monitoring` gained the parameter.
- **Segments need `!important`.** `gem-column` writes its default width and height as inline styles on its host, so the first version drew 50 segments of size 0 (counted in the DOM, invisible on the screenshot). The size rules of the bar use `!important`.
- **Generator default literals.** `long dismissedRunId = 0` does not compile in the generated Java (`int` to `Long`); `0L` does, as in the model.
- **Import across packages.** `NavContainer` is in `gui.navigation`, so it needs `import gui.RunBanner;`.
- **Headless Chrome.** A script that works with two tabs has to `bringToFront()` the tab it interacts with, otherwise the protocol call times out.

## Risks / Trade-offs

- [Dismissal is not stored] → by design (no storage); the message is informational and step 18 adds the one-time dialog.
- [A stale "ended" message after a backend restart] → `lastEndedRunId` is persisted, so it reads "Run N has ended" until dismissed; acceptable and informational.
- [Redraw cost of 50 segments every 250 ms] → fresh list only when the filled count changes; checked in the browser.
