# Proposal

## Why

The repository is still the MontiGem Carrental tutorial. FT-DT (see `PLAN.md`, SRS in `material/`) needs its own domain model, server class, configuration and project rules before any feature step can build on it. Every later step depends on this skeleton and on the standing rules being visible to every proposal.

## What Changes

- Replace `models/Carrental.umlp` by `models/Ftdt.umlp` (`umlp Ftdt`): enums `MachineState`, `Colour`, `Branch`, `GripperPosition`; abstract `MachineData`; five abstract per-type data classes with the Table 3.1 attributes and initial values; a `…Twin` and a `…Snapshot` subclass per type; `ActivitySample`. No associations.
- Rename the server class to `ftdt.FtdtServerApplication` (`scanBasePackages` → `ftdt.service`) with an empty `initEntities()`.
- **BREAKING** Remove all Carrental/tutorial code: `backend/src/main/java/carrental`, `Car*.gui`, `Customer*.gui`, `SimpleCarList.gui`, their frontend Java and `CustomerOverviewGUITest`, all `SOL start/end` comments, the `gui/SimpleCarList` redirect, the `guiCreateModels` entries, and the Carrental references in the hand-written `frontend/config/src/app/app.component.ts` and `index.html`.
- Keep `NavContainer` and a `Start` page that only shows "FT-DT" inside `NavContainer`.
- `database.properties` reads `jdbc_driver`, `database_url`, `user`, `password` from the environment, defaulting to the H2 file database `jdbc:h2:file:./data/ftdt`; `.gitignore` gets `data/`.
- JUnit tag `slow` is excluded unless `-PincludeSlow=true` (backend and frontend).
- Add `ftdt.sim.SimConstants` with the Table 1.3 constants.
- Write the standing rules, machine table (Table 1.2) and constants into `openspec/config.yaml` (`context:`) and the "Project Context" section of `AGENTS.md`.

## Capabilities

### New Capabilities
- `project-skeleton`: the FT-DT application skeleton: twin domain model, server application, start page, environment-driven database configuration with automatic schema creation, no login and no personal data, and the slow-test switch.
- `sim-constants`: the named SRS constants and the six machine names in process order, available as exact identifiers to all later code.

### Modified Capabilities

(none; `openspec/specs/` is empty)

## Impact

- Models: `models/` (Carrental.umlp deleted, Ftdt.umlp added); generated code under `backend/build` and `frontend/build` changes completely (not edited by hand).
- Backend: `backend/src/main/java` (new `ftdt` package, `carrental` removed), `database.properties`, `backend/build.gradle` (test tag filter).
- Frontend: `frontend/src/main/gui`, `frontend/src/main/java`, `frontend/src/test`, `frontend/build.gradle`, `frontend/config/src/app/app.component.ts`, `frontend/config/src/index.html`.
- Project files: `.gitignore`, `AGENTS.md`, `openspec/config.yaml`.
- Satisfies CON-1, CON-2, CON-4, CON-5, SEC-1, SEC-2, SEC-3, DAT-1, DAT-3, AS-3 (as foundations).
- Out of scope: any twin initialisation (step 02), MQTT, simulation logic.
