# Design

## Context

Step 18 added the filtered run list `newest:<N>` in `FtdtManagerImpl` and the lesson that page Java code cannot read the ID list (lists become arrays). `RunList` loads a window with `getFilteredSimulationRunList` and sets the list before the generated initialisation. See proposal.md.

## Decisions

**D1: Same filter.** `RunCompare` asks for `newest:3`, cuts to three itself (the mock may return more), orders newest first and sets its run list before the generated initialisation, exactly as `RunList` does.

**D2: Layout.** One column per run in a row; each column iterates over the text lines of a helper `compareLines(run)` (start, real duration, packages per hour, total energy, expected, generated, difference). A fixed first column names the rows. Texts come from `RunListLogic` (`differenceText` new; start, duration and decimals exist).

**D3: Difference.** `(generated − expected) ÷ expected × 100` with one decimal and a sign for negative values (`-42.7 %`), `+` for positive values, `0.0 %` for equality and `-` without expected packages. Computed in whole arithmetic on doubles, rounded half up.

**D4: Links.** A button "Compare runs" on `RunList` and a navigation entry; both use `Router.navigate` / the navigation target (`GemButton.routerLink` does not navigate).

**D5: Tests.** Logic tests of the difference text; SimulatedGUI tests with four stored runs (three newest, order), an AC-5-like run (150 expected, 86 generated, -42.7 %), fewer than three, none; the backend loading test with 20,000 runs also loads `newest:3` in under 3 s. Browser check with real runs.

## Risks / Trade-offs

- [Results of a running run are incomplete] -> a running run shows "running" for its duration and its current numbers.
