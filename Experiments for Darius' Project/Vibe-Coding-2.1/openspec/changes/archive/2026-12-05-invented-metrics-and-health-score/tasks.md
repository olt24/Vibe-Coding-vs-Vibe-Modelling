# Tasks

## 1. Health score

- [x] 1.1 Add the clock bean and `HealthScore` with tests (d = 10, D = 30 gives 67; ERROR gives 25; no dates gives -1; limits, invalid dates, mean); verify `gradle test` passes
- [x] 1.2 Make the global statistics writable and add `GlobalStatsService` with exact totals; verify tests of accumulation and storage
- [x] 1.3 Add the shared lock and `MaintenanceService` with tests for setting and clearing dates and the stored score; verify `gradle test` passes

## 2. Counting

- [x] 2.1 Add `MessageMetrics` with tests for what counts, the blocks of 100, separate machines and recomputation on state changes; verify `gradle test` passes
- [x] 2.2 Add the 10 s log of counts with a test that it logs only after changes; verify `gradle test` passes
- [x] 2.3 Extend the M-1 test with the counts, totals, score -1 and a limit of 30 s; verify it passes

## 3. Documentation

- [x] 3.1 Update `README.md` with the totals, the score and the count log; verify the documented command runs as written

## 4. Integration check

- [x] 4.1 With retained messages cleared, publish one replay pass into a freshly started backend; verify `GET /api/stats` shows 41000, 109.21 and -1 and the last logged counts are 374, 11368, 117, 6080, 538, 13407
- [x] 4.2 Verify `gradle build` passes
