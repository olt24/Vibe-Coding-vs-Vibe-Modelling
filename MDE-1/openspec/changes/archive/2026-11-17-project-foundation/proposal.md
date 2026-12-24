# Proposal

## Why

The project is still the MontiGem car-rental tutorial template (diagram `Carrental`). FT-DT (Fischertechnik Production Line Digital Twin) needs its own domain model, configuration, constants and project rules before any ingestion, simulation or UI work can start. Every later step of `PLAN.md` builds on this skeleton.

## What Changes

- Replace `models/Carrental.umlp` with `models/Ftdt.umlp` (`umlp Ftdt`): enums `MachineState`, `Colour`, `Branch`, `GripperPosition`; abstract `MachineData`; five abstract per-type data classes with the Table 3.1 attributes and initial values; a concrete `...Twin` and `...Snapshot` subclass per type (ten classes); class `ActivitySample`. No associations.
- Rename the server class to `ftdt.FtdtServerApplication` with `scanBasePackages` set to `ftdt.service`.
- **BREAKING**: remove all Carrental/tutorial code: `backend/src/main/java/carrental`, the `Car*`, `Customer*` and `SimpleCarList` GUI models and their frontend Java, `CustomerOverviewGUITest`, all `SOL start/end` comments, the routing redirect to `gui/SimpleCarList`, and the `guiCreateModels` entries (set to `[]`).
- Keep `NavContainer` and turn `Start` into a page that only shows "FT-DT" inside `NavContainer`.
- Database configuration from the environment (`jdbc_driver`, `database_url`, `user`, `password`) with defaults for the local H2 file database `jdbc:h2:file:./data/ftdt`; `data/` goes into `.gitignore`.
- JUnit tag `slow`, excluded unless `-PincludeSlow=true`.
- Create `ftdt.sim.SimConstants` with the Table 1.3 constants under their exact SRS names.
- Write the standing rules, the machine table (Table 1.2) and the Table 1.3 constants into `openspec/config.yaml` (`context:`) and the "Project Context" section of `AGENTS.md`.

## Capabilities

### New Capabilities
- `twin-domain-model`: the persistent FT-DT domain model (machine data hierarchy, twin and snapshot classes, activity samples) and the exact SRS identifiers and constants it uses.
- `runtime-configuration`: environment-driven database configuration with a local H2 default, automatic schema creation on first start, no credentials in source, no login and no personal data.

### Modified Capabilities

None. `openspec/specs/` is empty.

## Impact

- `models/`: `Carrental.umlp` removed, `Ftdt.umlp` added.
- `backend/src/main/java`: `carrental` package removed; `ftdt.FtdtServerApplication` and `ftdt.sim.SimConstants` added; `backend/src/main/resources/database.properties` changed.
- `frontend/src/main/gui`, `frontend/src/main/java`, `frontend/src/test`: tutorial pages, HWC and test removed; `Start` and routing adapted; `frontend/build.gradle` `guiCreateModels` set to `[]`.
- Build: `backend/build.gradle`/root build gain the `slow` test tag handling.
- Docs/config: `openspec/config.yaml`, `AGENTS.md`, `.gitignore`.
- Generated code under `backend/build/` and `frontend/build/` is regenerated and never edited by hand.
