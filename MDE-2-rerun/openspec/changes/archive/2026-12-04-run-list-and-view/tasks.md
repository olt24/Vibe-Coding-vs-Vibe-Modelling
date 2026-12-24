# Tasks

## 1. Backend

- [x] 1.1 `newestRunIds` in `models/Ftdt.umlp`, its command and `ftdt.sim.RunWindow`, with the ID source of `FtdtMock` (D1); schema check
- [x] 1.2 Drop old activity samples although the cache was emptied, with tests (D7)

## 2. UI

- [x] 2.1 `gui.RunTexts` and page `gui.RunList` with "Show more", reload on new runs and navigation entry "Runs" (D2, D5)
- [x] 2.2 Page `gui.RunView` with parameters, results, running notice and "Run not found" (D3, D6)
- [x] 2.3 Banner button enabled and the one-time offer of the results (D4)

## 3. Tests and verification

- [x] 3.1 SimulatedGUI tests: order and summary, "Show more", selecting, parameters and results, running run, "Run not found", banner button, offer
- [x] 3.2 Backend tests: newest IDs; with 20,000 seeded runs the first page loads in under 3 s (tag `slow`, run explicitly)
- [x] 3.3 `gradle build -x testApp` passes
- [x] 3.4 In a real browser: list, "Show more", opening a run, unknown ID, a run watched to its end with the offer and the filled view, and timing with many stored runs
