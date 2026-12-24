# Design

## Context

See proposal.md - Why. `routerLinkActive` matches by path prefix. The Material datepicker uses `NativeDateAdapter`, which parses text with `Date.parse`.

## Decisions

- **Navigation**: `routerLinkActiveOptions` with exact matching.
- **Dates**: `IsoDateAdapter` extends `NativeDateAdapter`, overriding only `parse` (strict yyyy-M-d, checked to exist) and the input's display format; calendar labels stay as before. `provideIsoDateAdapter()` replaces the native provider in the application and in tests. A day-first format was rejected: ISO is unambiguous and matches every other date in the application.
- **Hint**: both fields get a `yyyy-mm-dd` placeholder, and the validation message names the format.
