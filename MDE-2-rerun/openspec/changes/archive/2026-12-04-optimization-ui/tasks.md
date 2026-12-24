# Tasks

## 1. UI

- [x] 1.1 Section "Suggest parameters" in `RunView` with choices, request, goal buttons and table (D1–D3)
- [x] 1.2 Hand-over to the simulation page (D4); record it in PLAN.md
- [x] 1.3 Discarding requests (D5)

## 2. Tests and verification

- [x] 2.1 SimulatedGUI tests: request with g fixed, table rows, switching goals, choices changed afterwards, everything fixed, use values and start, later visit, discard on leaving, on asking again and on another run
- [x] 2.2 `gradle build -x testApp` passes
- [x] 2.3 In a real browser: the whole flow from a run to a started run with the suggested values, and that no request stays
