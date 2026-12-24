# Tasks

## 1. Line schematic

- [x] 1.1 Move the state colours into shared CSS properties in `styles.css` and use them for the card badge. Verify: the existing Karma tests pass.
- [x] 1.2 Add the schematic component (inline SVG, six nodes, edges E1 to E6, state colour and state text) with Karma tests for the nodes, the edges' endpoints, all three state colours and in-place updates. Verify: the Karma tests pass.
- [x] 1.3 Show the schematic in the monitoring view above the cards, only when there are twins, inside the container that is dimmed when the connection is lost. Verify: Karma tests for no schematic before data, updates from `/ws` messages, outdated marking and no package elements.

## 2. Machine details

- [x] 2.1 Add `machine-attributes.ts` with the Table 3.1 names, order and units, and value formatting shared with the card summary. Verify: Karma tests for false, 0, "none", "unknown", units and rotation rounding; the card summary tests still pass.
- [x] 2.2 Add the details dialog, which follows `twins$` by machine name and shows its own outdated notice. Verify: Karma tests that it lists every attribute, against a second copy of Table 3.1, for each of the five machine types (all six machines), updates while open and shows and clears the notice.
- [x] 2.3 Make the card clickable, with the machine name as a button, and open the dialog from the monitoring view. Verify: Karma tests that a click on the card and on the button each open exactly one dialog for that machine, that it closes, and that the only controls are the six detail buttons.

## 3. Browser test and documentation

- [x] 3.1 Extend the browser test: processing `isExecuting` true turns the schematic node from grey to green (computed fill, drawn with a size), an open dialog updates in state and attribute, and the dialog's names equal the backend's attribute names for all six machines. Verify: `gradle testApp` passes without browser errors.
- [x] 3.2 Extend the browser test for the keyboard (Enter and Space open, Escape closes, focus returns) and for the outdated notice in an open dialog while the backend is down. Verify: `gradle testApp` passes.
- [x] 3.3 Describe the schematic and the machine details in the README. Verify: the text matches what the running application shows.

## 4. Integration

- [x] 4.1 Run `gradle clean build` and check that the production build reports no budget warning. Verify: the build passes with no test failures.
- [x] 4.2 With the application started by `gradle bootRun` and the replay running, compare many times that each schematic node's state and colour match its card, and look at screenshots of the schematic and a dialog. Verify: no mismatch, RUNNING and IDLE both seen, no browser errors.

## Workflow follow-up

- Verify the change, then archive it with the delta specs synced.
