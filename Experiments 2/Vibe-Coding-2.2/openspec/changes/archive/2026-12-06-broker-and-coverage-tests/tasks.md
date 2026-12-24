## 1. Build and product

- [x] 1.1 Add `brokerTest` and exclude the tag from `test`; add `PahoConnector.isSubscribed` and `MqttLifecycle.isConnected`

## 2. Broker tests

- [x] 2.1 Write `BrokerSupport` (broker URL, MQTT check with the stated advice, clean-broker guard, paced publisher with retain off)
- [x] 2.2 Write `BrokerAc3Test` (the AC-3 messages and states)
- [x] 2.3 Write `BrokerReplayTest` (all of M-1 on a fresh context: AC-1 and AC-2 values)

## 3. Coverage

- [x] 3.1 Audit MAI-2 against the existing tests; add the cycle-time test through the processor and a check that the product source has no MQTT publish call
- [x] 3.2 Document the test commands and the MAI-2 coverage map in `README.md`

## 4. Verification

- [x] 4.1 With the broker running and the replay stopped, `gradle brokerTest` passes; with the broker stopped it fails with the stated message and `gradle build` still passes; run the whole build
