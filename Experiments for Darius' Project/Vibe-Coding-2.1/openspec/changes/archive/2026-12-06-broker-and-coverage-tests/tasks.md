## 1. Build

- [x] 1.1 Exclude the tag `broker` from `test` and add `brokerTest` with its broker check and message

## 2. Broker tests

- [x] 2.1 Add a test publisher with pacing, a probe that waits for the subscription, and the shared Table 7.1 assertions
- [x] 2.2 AC-3 test against the broker (tag `broker`)
- [x] 2.3 AC-1 and AC-2 test with all of M-1 on a fresh context (tag `broker`)

## 3. Coverage and documentation

- [x] 3.1 Check the existing tests against MAI-2 and add a test that asserts all six cycle times
- [x] 3.2 Document the test commands in README.md
- [x] 3.3 Run `gradle build`, `gradle brokerTest` with the broker up, and `gradle brokerTest` with it stopped
