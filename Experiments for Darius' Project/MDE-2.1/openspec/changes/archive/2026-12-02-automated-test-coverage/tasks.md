# Tasks

## 1. Audit

- [x] 1.1 Build the coverage matrix (rule, existing test, gap) for ING-4, ING-5, the registry and the model from the SRS text and the test sources, and keep it in `openspec/changes/automated-test-coverage/matrix.md`; verified by every rule having a row naming a test or a gap.

## 2. Close the gaps

- [x] 2.1 Add the missing parser tests (ING-4 and ING-5 boundaries and rules from the matrix); verified by `gradle :backend:test --tests "dtps.ingestion.MessageParserTest"` passing and by each new test failing when its rule is temporarily broken in a scratch copy of the parser.
- [x] 2.2 Check the registry against the matrix: `MachineRegistryTest` already covers every rule (the audit found no gap, so no test is added); verified by `gradle :frontend:test --tests "dtps.MachineRegistryTest"` passing in the final build.
- [x] 2.3 Add the missing simulation-model tests (cycle times, error model, failure reasons, seeds) from the matrix; verified by `gradle :backend:test --tests "dtps.simulation.*"`.

## 3. End-to-end test

- [x] 3.1 Extract the broker probe into the test helper `BrokerAvailability` and use it from `LineMqttServiceBrokerTest`; verified by that test still passing and being skipped without a broker.
- [x] 3.2 Add `IngestionEndToEndBrokerTest`: isolated base topic and filter, publish a fixed sequence plus invalid and foreign messages, assert attributes, totals and that invalid messages change nothing; verified with the broker running (executed, passes) and not running (skipped).

## 4. Documentation and build

- [x] 4.1 Document in `README.md` how to run all tests with and without the broker and where to see skipped tests; verified by following the text.
- [x] 4.2 With only the broker running, `gradle :backend:test --rerun` then `gradle build -x testApp` pass and the backend report shows the broker tests executed with none skipped; with no broker, `gradle :backend:test --rerun` passes and reports them as skipped; backend and UI start.
