# Proposal

## Why

A user can open one run at a time, so judging whether a change of parameters helped means remembering figures from page to page (ANA-2).

## What Changes

- A page "Compare runs" showing the three most recent stored runs side by side: start date, real duration, packages per hour, total energy, expected and generated packages and their difference in percent.
- It is reached from the navigation, below "Runs", and from the run list.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `run-analysis`: comparing the latest runs.

## Impact

New page `gui.RunCompare`, `RunList`, the navigation. No change of stored data or of the backend.
