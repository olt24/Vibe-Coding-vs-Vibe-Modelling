# Tasks

## 1. Checks and fixes

- [x] 1.1 `ftdt.ScaleTest` with 20,000 runs; remove the two partial tests; `gradle test -PincludeSlow=true` passes
- [x] 1.2 Time the views in a browser with 20,000 stored runs; fix any above its limit
- [x] 1.3 No hand-written SQL; configuration from environment and properties
- [x] 1.4 Label of the stop button; walk through the way of a first-time user and count the clicks
- [x] 1.5 Malformed messages on the composed system during the replay; AC-1 there
- [x] 1.6 Through the interface: AC-5 at s = 50, AC-7, and AC-5 at s = 500 against s = 50 (AC-8)

## 2. Verification

- [x] 2.1 `gradle build -x testApp` passes; schema check
- [x] 2.2 Table of the acceptance criteria with their evidence
