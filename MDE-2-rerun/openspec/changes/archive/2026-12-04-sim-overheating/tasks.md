## 1. Engine

- [x] 1.1 Heat levels, transfer heat and cooling events (D2, D3)
- [x] 1.2 Overheating phases, their power, twin state and held-back timers and exits (D1, D4, D5)
- [x] 1.3 Accessors and `OverheatingEvent` (D6)

## 2. Tests and verification

- [x] 2.1 Tests for heat, cooling, threshold, the two phases with their energy, continuing afterwards (activity and wait state), twin state and the event list
- [x] 2.2 Acceptance tests AC-4, AC-5 and AC-6
- [x] 2.3 `gradle :backend:test` and `gradle build -x testApp` pass
