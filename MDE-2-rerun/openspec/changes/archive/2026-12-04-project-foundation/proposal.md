# Proposal

## Why

The repository still holds the MontiGem tutorial application (domain `Carrental`). Every later FT-DT capability needs the FT-DT domain model, a persistent and environment-configurable backend, the SRS constants and recorded project rules before it can be built (PLAN.md step 01).

## What Changes

- **BREAKING**: `models/Carrental.umlp` is replaced by `models/Ftdt.umlp` (`umlp Ftdt`) with the twin model of SRS Table 3.1 and `ActivitySample`. Existing tutorial data is not carried over.
- **BREAKING**: All tutorial code is removed (backend package `carrental`, car and customer pages, their Java HWC and GUI test, `SOL start/end` comments, the `gui/SimpleCarList` redirect, the `guiCreateModels` entries). The server class becomes `ftdt.FtdtServerApplication`, scanning `ftdt.service`.
- The UI is reduced to `NavContainer` and a `Start` page that says "FT-DT"; the hand-written Angular shell is repointed to the `Ftdt` manager.
- The database defaults to a local H2 file `./data/ftdt`, overridable from the environment; the credentials in source are removed; `data/` is ignored by git.
- Tests tagged `slow` run only with `-PincludeSlow=true`.
- SRS Table 1.3 constants are available as `ftdt.sim.SimConstants`.
- Standing rules, the machine table (Table 1.2) and the constants (Table 1.3) are recorded in `openspec/config.yaml` and `AGENTS.md`.

## Capabilities

### New Capabilities

- `application-platform`: how FT-DT builds, starts, stores data and is configured; start page; no login and no personal data.
- `twin-domain-model`: the data held per machine twin and snapshot, activity samples, and the shared SRS constants.

### Modified Capabilities

None; `openspec/specs/` is empty.

## Impact

- Model: `models/`.
- Backend: `backend/src/main/java`, `backend/src/main/resources/database.properties`, `backend/build.gradle`, new backend tests.
- Frontend: `frontend/src/main/gui`, `frontend/src/main/java`, `frontend/src/test`, `frontend/config/src/app/app.component.ts`, `frontend/config/src/index.html`, `frontend/build.gradle`.
- Repository: `.gitignore`, `AGENTS.md`, `openspec/config.yaml`.
- No new dependencies.
- SRS coverage: CON-1, CON-2, CON-4, CON-5, SEC-1, SEC-2, SEC-3, DAT-1, DAT-3, AS-3.
