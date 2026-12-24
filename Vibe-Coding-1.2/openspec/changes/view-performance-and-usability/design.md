# Design

## Context

The views of stored runs ask for one page of the list, the three newest runs or one run; a run's figures per colour are added up from its packages on each request, which took about 0.5 s for the largest run in a test of the reader alone. The first load of the UI is about 840 kB, unpacked; Plotly is loaded when a chart is first drawn. The server does not compress. `SyntheticRunFixture` inserts complete runs in bulk. The start page is the monitoring view; the navigation names the simulation view "Simulation", the run buttons "Start" and "Stop", and the offer at a run's end "Open results".

## Goals / Non-Goals

**Goals:** a PER-5 check that measures what a user waits for; fixes only where it fails; a first run that needs no explanation.

**Non-Goals:** faster than required; changes of behaviour; a tour, help pages or other new features; other defaults; judging usability by a test, which only a person can.

## Decisions

**Measured like a user.** One browser test fills a database file: 20,000 runs by the fixture and, made by the engine and the real store, one run of 365 days with a package each minute. The application is started on that file afterwards, so that nothing of it is in memory. Each view is opened in a new browser context, which has no cache. The time runs from the navigation until the view's content is there and one thing has been done with it that needs the running application: typing into the form, choosing a machine, following a link to another run, ticking a value in the suggestion panel. For a run, content includes six drawn charts. The test prints every time, so that the margin is known.

**The test's own time kept out.** What a view shows is waited for with conditions tried at every frame, which fail the test if they never hold. Playwright's assertions are not used for that. They look again after pauses that grow to a second: a run view that was complete after 2.07 s by the page's own clock was reported as 3.10 s. And checking once more, through Playwright's locators, the six charts already waited for took about 0.5 s on the 62,000 elements of the largest run. Verification found both, when the test failed on a busy PC.

**The slowest first.** The first view opened pays for a database that has read nothing, so the test opens the largest run first, and also measures it again in a fresh context.

**Fix only what fails.** The test is written before any speed change. What it shows too slow, and why, decides the fix among those PLAN.md names: an index, a bounded query, a lazily loaded route or library, compression. The design records the measurement and the choice. A view within the limit is left alone.

**Labels.** "Start" and "Stop" become "Start run" and "Stop run" ("Stopping…" stays), and every text that names them follows. "Simulation" and "Open results" already say what they do.

**One hint** by the run buttons, there whether or not a run is going on: "With the default parameters, a run takes 75 minutes. You can stop a run at any time; its results up to then are kept." It states the defaults and stays true when parameters are changed.

**The path by its words.** A browser test goes from `/` to the results finding everything only by visible text and the roles of links and buttons, with no ids, classes or test hooks.

**The human check.** Whether a first-time analyst manages without help can only be seen with one. It is a task of its own that stays open until a person has done it; the change is not archived before.

**What the measurement showed** (development PC, seconds until used, measured with the test as corrected; three runs of each):

| View | Without the two fixes | With them |
|---|---|---|
| Run of 365 days, first view after the start | 3.18 to 3.45 | 2.43 to 2.64 |
| Run of 365 days | 2.79 to 2.88 | 2.25 to 2.32 |
| Every other view | up to 0.69 | up to 0.76 |

Only the largest run failed. Its time went to the request (about 0.9 s), the building of the page with its list of 8,760 hours (about 0.35 s), fetching Plotly, which started only when the first chart was made (about 0.35 s), and drawing, two charts of them with 8,760 bars. Two of the fixes PLAN.md names were enough:

- **An index** over `run_package (run_id, colour, completed_at_micros, created_at_micros)` holds every column that the grouped query reads. On 525,600 packages just opened, the query went from 0.4–0.6 s to about 0.22 s. Cost: such a run takes about 11 MB more once the file is compacted (27 instead of 16 MB for its packages); H2's file is larger than that until it reuses the room. Storing it takes somewhat longer, well within the grace period of a stop. A database with runs gets the index once, at its next start.
- **Plotly fetched with the run:** the run view asks for the library when it opens, beside the request for the run. It is still loaded only by views that draw.

Compression was left out: on one host it saves no time worth its cost, and nothing needed it. What remains is the browser's own work, building and drawing; changing the charts or the hourly list would change what the view shows.

Under Compose with the broker, backend and replay held to the same 4 cores and the backend to 8 GB, the replay running and the browser on the host, the same views with 20,000 stored runs took 1.72 s (run of 365 days, first view after the start), 1.34 s (the same again) and 0.52 s or less (all others).

## Risks / Trade-offs

- [Times depend on the machine, and the test's host has more cores than the 4 of the requirements' target] → the times and margins are reported; a run on 4 CPUs under Compose limits is part of the checks.
- [The test takes a while to fill the database] → it runs with `gradle build` only, like all browser tests.
- [A passing automated path does not show that a newcomer finds it] → the human check.
