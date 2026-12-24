# Design

## Context

`SimulationRequestReader` checks a request body field by field with the defaults of Table 3.3 and the rules of SIM-1 and I-9. `SimulationService` rebuilds a request from a stored run for restart. The details are a dialog; the overview holds the form and the list. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- One set of checks for requests and files; one conversion from a stored run for restart and export.

**Non-Goals:**
- Editing an imported configuration before it starts; importing several files at once.

## Decisions

**One reader.** `read` and a new `readFile` share all checks and differ only in the two defaults that differ in a file: speed 0, so a missing speed is refused, and recovery time 0.

**File record.** `RunConfigurationFile` is a record with exactly the thirteen keys, built from the request that restart already rebuilds. A dedicated record rather than the request itself keeps internal fields such as the slot list out of the file.

**Download.** The endpoint sets `Content-Disposition: attachment` with a UTF-8 file name; the dialog offers a plain download link, so the browser names and saves the file. Building the file in the UI was rejected because the format would then live in two places.

**Upload.** The UI reads the picked file as text and posts it unchanged as `application/json`. The backend takes bytes and decodes UTF-8 itself, so the content type of a client cannot garble names.

**UI.** The import is its own component beside the form: a button that opens a hidden file input, cleared after each pick. It adds the answered run to the live data.

## Risks / Trade-offs

- [A very large file is read into memory] -> Meant for a trusted local network; anything but a small JSON object is refused after reading.
- [A file name the operating system reserves] -> The browser adjusts it when saving.
