## Context

The frontend is one bundle: every view is imported by the routes, and Plotly, which only the monitoring cards and a run's results draw with, is imported statically; the main file is about 4.2 MB. The backend does not compress responses. The run list reads 50 runs a page by their primary key, the comparison three, and one run is read with its parameters, its stored series and its package records added up by the database. A run of 365 days has series of 8,760 hours, which two of its charts draw as that many bars. `SyntheticRuns` in the unit tests' sources fills a database with ended runs; the browser tests cannot see it.

## Goals / Non-Goals

**Goals:**
- A repeatable measurement of every view, which fails when one becomes too slow.
- Changes for speed only where a measurement asks for one.

**Non-Goals:**
- Any change of what a view shows or does.
- Speed over slow networks or on slow devices.

## Decisions

### Measure first, then change
The PER-5 test is written before anything is made quicker, and its times are recorded. Of the means PLAN.md names (indexes, bounded queries, lazily loaded routes or Plotly, compression), only those are used that a view over the limit needs.

The SRS sets performance targets for one host with 4 CPU cores and 8 GB of memory that runs the whole system. The computer measured on has 16 logical processors, so the application, the database and the browser were also limited together to 4 of them, which share 2 cores.

| Measurement, on 4 processors | Slowest view |
|---|---|
| PER-5 test, nothing changed (twice) | 2.3 s: the comparison, whose measure includes opening the run of 365 days |
| The run of 365 days opened first after a start of the backend, nothing changed | 3.1 s, over the limit; opened again 2.7 s |
| The same with the index below | 2.5 s; opened again 2.0 s |
| PER-5 test with the index | 2.0 s |

All other views stayed under 1 s in each measurement. The PER-5 test passed unchanged because its database had just been filled, so the records were still in memory. A start of the backend, as after every restart of the system, was therefore measured as well, on a database file with the same runs.

### One index for the totals of a run
The one slow part was the request for the large run: about 1.05 s, against 5 ms for an ordinary one. It totals the run's 525,600 package records, and found each record in the table through the primary key, reading about 45,600 pages. The index `run_package_totals` on (`run_id`, `colour`, `created_micros`, `completed_micros`) holds all the query uses; it reads about 400 pages, and the request takes 0.6 s. A repository test fails if the query stops using the index. Neither lazy loading nor compression was needed: scripts arrive in milliseconds on the host.

The cost: storing a run of 365 days took 5.1 s instead of 4.3 s in a test, within the 30 s a shutdown allows. On a database made before, the first start builds the index once, which took about 1.5 s for each run of that size.

### What "usable" is measured as
Each view is opened in a new browser context, so nothing is cached, with the application already running. The clock starts with the navigation. The main content must be visible, and then an interaction with it must have its effect: a card of the monitoring view opens its details, a field of the form changes what the form says, a link is followed, a box of the suggestion panel is ticked. The time until that effect is the measure, as a page whose main thread is busy drawing would answer late. Charts count as shown when each has drawn its bars.

### One test, one database
The test seeds a database file, as in use, once, and opens every view in turn, reporting all times before it fails, so that one run shows every view that is too slow. The large run is added by the same fixture: a run of 365 days with 525,600 package records and full series. Its values are synthetic; only their number and shape matter.

### The fixture for the browser tests
The browser tests get the compiled test classes on their class path, not the unit tests' resources, whose settings would otherwise apply to them. Moving the fixture to a source set of its own was the alternative; it would move more for the same effect.

### The hint
The hint is plain text above the buttons of the simulation view. It names 75 minutes, the real duration of the defaults, and a test ties that to the defaults, so that the two cannot drift apart.

### The USE-1 test and the person
A browser test goes the way of USE-1 by the accessible names and visible texts only, with no CSS selectors for what it presses. It cannot show that a person understands the labels: for that, a person who has not seen the application tries it, started with `gradle composeUp`. The change was to be archived only after that. On 2026-11-29 the user decided to finish without this trial, so that a first-time analyst manages within 5 minutes without help is not verified; only the browser test of the labels is.

## Risks / Trade-offs

- [Timing depends on the computer] → The limit is the requirement's; the measured times are reported with the machine, and CI does not run the browser tests.
- [The PER-5 test measures with the records still in memory] → The first opening after a start was measured by hand, and a test keeps the index it depends on.
- [The first opening after a start was measured on a file just copied, which the operating system probably still held in memory] → It leaves 0.5 s of the limit; a read from the disk was not measured.
- [The memory limit of 8 GB was not enforced] → The backend and one browser used far less than it in earlier load tests.
- [Seeding makes the build slower] → The fixture inserts in one transaction; the added time is reported.
