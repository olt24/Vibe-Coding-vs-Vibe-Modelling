# Tasks

## 1. Backend

- [x] 1.1 Add `Occurrences.next` and `nextOccurrence` in answers; verify with fixed-time JUnit tests
- [x] 1.2 Add update and delete with parser, confirmation rule and push; verify with API tests (three confirmation cases, unchanged time, 400, 404)

## 2. Frontend

- [x] 2.1 Add schedule type, update, delete and `changed$`, and pure list and edit-form logic; verify with Karma tests
- [x] 2.2 Build the lists and make calendar entries selectable; verify with component specs
- [x] 2.3 Build the details and edit dialogs and wire them into the overview; verify with component specs

## 3. End to end and docs

- [x] 3.1 Playwright: listed as unconfirmed, open an occurrence, edit its time, see it confirmed, delete it; verify with `gradle :frontend:testApp`
- [x] 3.2 Update `README.md`; run `gradle build`
