## 1. Components

- [x] 1.1 Create `LineMachineBox.gui` with the three `@guard` variants showing machine name and state (D1, D5)
- [x] 1.2 Create `LineSchematic.gui` with six state parameters, the grid of D3 and its arrows
- [x] 1.3 Create `LineSchematic.scss` with the state colours of D4 and the box and arrow styling; run a `gui2java2ts` sync

## 2. Page

- [x] 2.1 Add the six state helpers and `stateOf` to `Monitoring.java` and place the schematic between header and cards in `Monitoring.gui` (D6, D7)

## 3. Tests and verification

- [x] 3.1 SimulatedGUI tests: the box of `HighBay01` takes the RUNNING variant after the backend sets its twin to RUNNING, the other boxes stay IDLE; IDLE and OVERHEATED variants
- [x] 3.2 `gradle build -x testApp` passes
- [x] 3.3 Browser check with the replay running: layout matches Figure 2, boxes change colour as the line works and agree with the cards; the OVERHEATED style renders red (applied by hand in the browser, because live data never reports OVERHEATED)
