# Design

## Context

The backend has the schedule endpoints and a `Clock`; the UI has Plotly behind a lazy loader (step 18) and the shared schedule service. The timeline is simulated data: the same machine and month must always give the same values.

## Goals / Non-Goals

- Goals: deterministic values, exact point counts, a view that never writes, a draft that lives only in the open view.
- Non-Goals: choosing other months, saving drafts, any change to schedules.

## Decisions

1. **Generator.** `TimelineGenerator.generate(machine, yearMonth)` uses `java.util.Random(lineIndex * 1000000L + year * 100 + month)` where lineIndex is the machine's place in the line (sortingLine 0 to highBay 5). The first `nextInt(30)` is the machine offset; then for each hour, in order, `nextInt(101) - 50` is the throughput noise and `nextDouble() - 0.5` the error-rate noise in percentage points. The hours run from 00:00 on day 1 to the last hour of the month, with no daylight-saving adjustment (a 30-day month has 720 points).
2. **Values.** Throughput = base for the hour (00 to 05 h 60, 06 to 11 h 140, 12 to 17 h 180, 18 to 23 h 100) + offset + 3 x month number (1 to 12) + noise, as an integer and at least 0. Error rate in percent = base (00 to 05 h 2, 06 to 17 h 1, 18 to 23 h 1.5) + 0.1 x (offset mod 5) + noise, at least 0.
3. **Best hours.** Score = throughput x (1 + error rate as a fraction), computed from the unrounded rate (I-22). The best hour has the lowest score, the second-best the next lowest; equal scores go to the earlier hour.
4. **Endpoint.** `GET /api/schedules/timeline?machine=` takes a schedule key (400 for a missing or unknown one) and uses the month of the backend clock (I-17). The answer holds `machine`, `year`, `month`, `points` (each `time` as `yyyy-MM-ddTHH:mm`, `throughput`, `errorRate` in percent with 2 decimals, `score` with 2 decimals) and `best` and `secondBest` as `{date, from, to, throughput, errorRate, score}` with a one-hour range `from` to `to` written `HH:mm`.
5. **View.** A machine select (all six), the Plotly line of throughput with the best and second-best hours as marked points, the two hours as cards with an Apply button each, and a read-only table of all schedules (description, machine, start, duration, interval, confirmed, applied) from `GET /api/schedules`. Applying adds the hour to a draft list kept in the component only; the list is gone after leaving the view and nothing is sent. The view issues only GET requests.

## Risks / Trade-offs

- The best hours are the lowest simulated scores, which fall into 00:00 to 05:59 because that period has the lowest base; a test pins this for every machine and month of a year.
- Plotly receives 720 to 744 points, which is light.
