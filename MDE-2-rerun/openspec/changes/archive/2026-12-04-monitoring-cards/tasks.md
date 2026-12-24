# Tasks

## 1. Monitoring page

- [x] 1.1 Add `gui/Monitoring.gui`, its HWC and styles with cards, summaries, activity charts, the "Live" label and the detail dialog; make it the redirect target and navigation entry and remove `Start`; verify `gradle :frontend:sync_gui2java2ts` succeeds
- [x] 1.2 Add SimulatedGUI tests with `page.init()`: six cards in process order, a backend twin change changing the card text in the client, summaries, every Table 3.1 attribute in the details of each type, clicking opening the dialog, chart data of the 60 newest samples as 0/1 and reuse of unchanged chart data; verify `gradle :frontend:test` passes
- [x] 1.3 Update the project context of `AGENTS.md` and `openspec/config.yaml` with what was learned about the page; verify `openspec context --json` succeeds

## 2. Integration checks

- [x] 2.1 Run `gradle build -x testApp`; verify success
- [x] 2.2 With backend, frontend, broker and replay: in a real browser verify six cards, drawn charts that advance, cards changing without reload, a click opening the details with every attribute and local time, values changing in the open dialog, and no console errors
- [x] 2.3 With five tabs open, measure the time from publishing a message to its display in every tab; verify at least 95 % are within 1 s

## Workflow follow-up

- Run the MontiGem reviewers after apply, then `/openspec-verify-change` and `/openspec-archive-change`.
