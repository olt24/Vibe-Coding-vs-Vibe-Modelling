# Tasks

## 1. Processing core

- [x] 1.1 Implement `dtps.Constants` and `MonitoringProcessor` with tests for every rule of Table 3.1, counting at 100, state change reporting and the status report; verify the tests pass
- [x] 1.2 Add the test that feeds all of M-1 through parser and processor; verify Table 7.1, state changes, RUNNING phases, accepted counts, 41,000.00 g, 109.21 kWh and health −1
- [x] 1.3 Implement `HealthScore` with tests for rounding, clamping, excluded machines, the mean and the ERROR cap; verify the tests pass

## 2. Domain writing

- [x] 2.1 Implement `DomainWriter` with tests for the single thread, the shared lock, periodic tasks surviving failures and the immediate variant; verify the tests pass
- [x] 2.2 Implement `MonitoringService` and wire it into `DtpsServerApplication`; verify `DtpsMockTestSetup` tests: attributes and totals on backend and client, writes only for differences, AC-3 and health recomputation after changed dates

## 3. Documentation and integration

- [x] 3.1 Document the monitoring log lines in `README.md`; verify the described lines appear
- [x] 3.2 Verify `gradle build -x testApp` passes and no generated TypeScript exists for the new backend classes
- [x] 3.3 Verify with a restarted broker, only the broker and one replay pass: the last status line shows the expected counts and totals and queue 0, and no status line of the pass shows 1 s delay or more
- [x] 3.4 Verify the AC-3 messages sent with `mosquitto_pub` give ConveyorBelt #1 ERROR then RUNNING and change nothing else, and that a browser client of the running backend receives the processed values
- [x] 3.5 Verify backend and UI start

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, then archive it with `/openspec-archive-change`.
