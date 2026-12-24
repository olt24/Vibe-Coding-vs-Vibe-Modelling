# Coverage matrix (SRS MAI-2)

Rule | Existing test | Gap
---|---|---
ING-4 split at "/" , machine = segments 1-4, signal = last segment | `MessageParserTest.identifiesTheMachineByFourSegmentsAndTheSignalByTheLast`, `acceptsEventsAsSegmentFiveAndExactlyFiveSegments` | none
ING-4 island-level events (segment 3 = events) ignored | `ignoresForeignTrafficWhateverItsPayload` | none
ING-4 fewer than 5 segments ignored (4, 3, 1, 0 segments) | same | none
ING-4 segment 5 neither events nor measurements ignored (`status`, empty, `Measurements`) | same | none
ING-4 unregistered machine ignored (`PunchingMachine01`, island 2, lower-case base) | same | none
ING-4 two registered machines told apart by their topic | none (the parser tests register one machine) | G3: end-to-end test registers all six
ING-5 JSON object with `value`; not JSON / array / scalar / missing field / bad UTF-8 / deep nesting rejected | `rejectsAnUnreadablePayload` | none
ING-5 boolean, integer, text values; machine_feedback fields | `readsBooleansIntegersAndTexts`, `readsTheThreeTextsOfMachineFeedback`, `aSignalWithoutARuleMayCarryABooleanAnIntegerOrAText` | none
ING-5 wrong type rejected for **each** signal of Table 3.1 | `rejectsAWronglyTypedValue` samples 3 of the 30 typed signals | **G1**: loop over every boolean and integer signal
ING-5 payload over 100 KiB dropped, exactly 102,400 bytes accepted | `dropsPayloadsOver102400BytesForEverySignal` | none
Registry: order, names, topics, factors, initial values, line order, schedule keys, unknown key, unsupported type, invalid config, changed file | `MachineRegistryTest` (frontend module, needs the domain manager), `MachineConfigTest` | none
Model: Table 4.1 process and cycle of all six slots | `ModelTest.everySlotHasTheProcessOfTable41`, `SimulationRunTest.givesTheSlotResultsOfTable72` | none
Model: error model (retries counted per workpiece, recovery then restart at transition 1, permanent failure after the last wait, no retries) | `SlotProcessTest` | none
Model: non-recoverable error ends the slot and is not counted | `SlotProcessTest.aNonRecoverableErrorEndsTheSlotAtOnceAndIsNotCounted` | none
Model: failure reason names the first failing slot (machine name without number) | `SimulationRunTest.aPartialRunFailsWithTheFailureThatCameFirstInPlantTime`, `aFailingGripperIsNamedWithoutItsNumber` | none
Model: the two failure texts ("Component broke down, maintenance required", "Not enough power") are the only ones and both occur | asserted only as "one of the two" in single runs | **G2**: over many seeds both texts occur and no other
Model: seeds (equal seed equal results at every speed, another seed differs, other slot other draws) | `SimulationRunTest.equalSeedsGive...`, `anotherSeedGivesOtherResults`, `SlotProcessTest.theSameSeedGivesTheSameSlotAndAnotherSlotItsOwnDraws` | none
MAI-2 message processing against a real broker | `LineMqttServiceBrokerTest` (service only: delivery, retained, reconnect); no test through the monitoring logic | **G4**: end-to-end test
README: how to run the tests with and without the broker | line 40 and 48 mention the commands only | **G5**
