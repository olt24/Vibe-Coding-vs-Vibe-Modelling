# Tasks

## 1. UI

- [x] 1.1 Page `gui.RunCompare` (D1–D4)
- [x] 1.2 Navigation entry below "Runs" and button in `RunList` (D5)

## 2. Tests and verification

- [x] 2.1 SimulatedGUI tests: three of four runs newest first, the AC-5 difference, fewer and no runs, running run, run without results, link from the list
- [x] 2.2 Backend test: with 20,000 seeded runs the three to compare load within 3 s (tag `slow`, run explicitly)
- [x] 2.3 `gradle build -x testApp` passes
- [x] 2.4 In a real browser with 20,000 stored runs: navigation, link, figures, a run watched to its end, timing
