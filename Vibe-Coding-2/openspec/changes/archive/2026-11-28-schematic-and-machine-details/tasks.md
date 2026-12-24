# Tasks

## 1. Schematic

- [x] 1.1 Define the state colours once in `styles.css` and use them in the card; add `LineSchematicComponent`; verify Karma tests show six nodes with `VacuumGripper01` once, the six numbered edges with their ends and direction, grey, green and red computed fills with the state as text, in-place updates and no packages
- [x] 1.2 Show the schematic in the monitoring view, greyed with the cards when the connection is lost; verify Karma tests show it only once twins are there and that it follows twin updates

## 2. Machine details

- [x] 2.1 Add the Table 3.1 attribute table and `MachineDetailsComponent`; verify Karma tests list every attribute of each of the five machine types with initial and set values, show updates while open and the lost-connection warning
- [x] 2.2 Open the dialog from the card through a stretched heading button; verify Karma tests show that clicking a card opens its machine's dialog, that the control is a focusable button and that the dialog closes

## 3. Browser tests and documentation

- [x] 3.1 Add `testApp` tests: `isExecuting` true turns the schematic node green while an open dialog updates; a click on a card's chart area and the keyboard open the details and Escape closes them; the dialogs of all six machines name the attributes of `GET /api/twins`; verify `gradle testApp` passes without page errors
- [x] 3.2 Describe the schematic and the details in `README.md`; verify the statements in the checks of group 4

- [x] 3.3 Fix activity charts collapsing after a window resize (found by task 4.2); verify a Karma test with two charts sharing a layout fails on the old component and passes with the fix

## 4. Integration checks

- [x] 4.1 Run `gradle clean build`; verify it passes with all new tests executed and none skipped
- [x] 4.2 With `gradle composeUp` and replay, compare in a headless browser the schematic colours with the card states over several minutes, with state changes seen; open details and see them change; verify there are no browser errors and the screenshots read well
- [x] 4.3 Run `gradle bootRun`; verify the start page shows the schematic and a dialog opens, then stop it

## Workflow follow-up

- Verify the change with `/openspec-verify-change`, fix all CRITICAL and WARNING findings, then archive it with `/openspec-archive-change` and sync the delta specs.
