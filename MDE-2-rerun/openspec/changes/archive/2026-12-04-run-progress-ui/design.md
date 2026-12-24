## Context

The runner of step 13 publishes progress on the synchronised `SimulationService` every 250 ms. Every page is wrapped in `NavContainer`. Step 14 found that components must get the service through `gui.SimulationServiceAccess`, and that bindings observe the service through methods that take it as a parameter.

## Goals / Non-Goals

**Goals:** SIM-6 and SIM-7 on every page from one place.

**Non-Goals:** opening results (step 18), packages (step 16), any model or backend change.

## Decisions

**D1 – `gui.RunBanner` in `NavContainer`.** `NavContainer` places the banner above the page content, so every page that uses it has it, including later ones.

**D2 – One progress block, `gui.RunProgress`.** The banner and the simulation page both use it; the banner's copy is styled smaller through its instance name. Two separate implementations would drift apart.

**D3 – The bar is two boxes.** A track with a fill whose width is bound to the percentage. The fenix library has no linear progress bar; its spinner is round and takes its colour as a parameter.

**D4 – Texts.** "Simulated time: 2 min 30 s of 5 min 0 s (50 %)" and "Packages: 4 expected, 2 generated, 1 completed · 0 overheating events". The percentage is whole-number arithmetic, rounded down, and 0 while the total is unknown.

**D5 – Ended run.** The message "Run <ID> has ended." shows while no run is active and `lastEndedRunId` is set, also after a reload: it is the state of the application, not of one page. The button "Open results" is in the banner behind a guard on `canOpenResults()`, which answers no until step 18 builds the view (PLAN).

**D6 – Service access as established:** `SimulationServiceAccess.service()` and methods with the service as parameter.

## Risks / Trade-offs

- [GUI tests do not create child components, and step 14 showed bindings that pass them and fail in the browser] → the progress is followed in a real browser on both pages, from start to end.
- [Changing `NavContainer` moves the layout of every page] → checked by screenshot.

## Open Questions

None.
