# Tasks

## 1. Restoring the defaults

- [x] 1.1 Add the button to `/simulation`; test restoring after every field was changed, with invalid and empty inputs, during a run, that nothing is sent, and that it is kept across views

## 2. Offer at the end of a run

- [x] 2.1 Give `runEnded` from the live connection as an event; test valid and invalid messages and that a later subscriber gets nothing
- [x] 2.2 Build the notices and place them in the shell; test appearing, order, no duplicates, dismissing, opening, scrolling to the top, and that nothing navigates or takes the focus
- [x] 2.3 Style the notices: sticky at the bottom, bounded height, usable at 360 px

## 3. Completion

- [x] 3.1 Add the `testApp` test: on `/`, a run stopped by another client, the offer, opening the right run's results
- [x] 3.2 Document both actions in the README
- [x] 3.3 Run `gradle clean build`; then, in the app started with `gradle bootRun`, use both actions at 1280 and 360 px with one and with many notices, and look at screenshots

## 4. Verification fixes

- [x] 4.1 Put the notices at the bottom of the window also under a view that does not fill it; checked in the real browser by a test that failed first
- [x] 4.2 Test in the real browser that the offer on the ended run's own page shows it from its top, which failed with the scroll taken out
