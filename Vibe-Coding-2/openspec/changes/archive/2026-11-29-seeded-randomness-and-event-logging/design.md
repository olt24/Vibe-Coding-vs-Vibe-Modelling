## Context

`RunConfig` provides the one `java.util.Random` bean; the run service gives it to each engine, which draws only package colours from it, and the optimization service draws its candidates from it. `MqttSubscriber` already logs the connection: connected, lost, reconnected, and the first failure of an outage. It logs the broker address without user information and never messages of exceptions, which could repeat it. `SimulationService` logs a short line at a run's start and, once stored, at its end; the engine already reports overheating events to an `OverheatingListener`, which nothing uses yet. Spring Boot's startup line names the operating-system user and the working directory.

## Goals / Non-Goals

**Goals:**
- Log lines that a test can check exactly.

**Non-Goals:**
- A log file, another log format or logging framework, or settings of levels; SLF4J Simple writes to the console, which Docker keeps.
- Seeding each run on its own, or repeating what depends on real time.

## Decisions

### The seed is read by the bean's method
The bean's method takes `${ftdt.random.seed:}` as text: empty means `new Random()`, otherwise `Long.parseLong` of it, and a failure stops the start with a message naming the setting. Text, because an empty environment variable, which `compose.yaml` passes when none is set, must mean no seed. A seed in use is logged, so that the log tells whether a run can be repeated.

### No other random source, checked on the sources
A test reads the Java sources of the simulation and optimization packages and fails if one of them creates a generator of its own or calls another source, as `NoPublishTest` checks for publishing. The bean itself is the one place that creates one. A runtime test cannot show that a source is not used.

### Two applications in one test
The test of repeatability starts the whole application twice, each with an empty database in memory, and performs the same operations over HTTP: runs short enough to reach T within seconds, each followed by a request for suggestions. It compares the colours of the package records and the answers. Applications with another seed and without one show that the comparison would notice a difference.

### One end line, where the end is taken
The end is logged where the run service takes the results, which happens once, and not where storing succeeds, which may be later or, at shutdown, never. The reason is "reached T" whenever the engine has reached T, however it was ended; else it is that of the caller, a stop or the shutdown. A successful store is only mentioned again if one had failed. The service gets its logger through a second constructor, so tests can record the lines; SLF4J Simple's output cannot be captured reliably.

### Overheating through the engine's listener
Each engine is given a listener that logs the run's ID, the machine and the simulated time in seconds. It runs on the run thread and calls nothing back. A long run logs each of its events; they are what MAI-1 asks for.

### Spring's startup information is off
`spring.main.log-startup-info=false` removes the "Starting" line, which names the user and a path in the user's home directory, and with it the "Started" line. Replacing them with lines of our own was the alternative; nothing needs them.

## Risks / Trade-offs

- [A stop or a request during a run changes later draws] → Inherent in one shared generator drawn from in real time; the README says what can be repeated.
- [Libraries may log text that this project does not control] → The final check searches the whole log of a successful start on a user's computer for the user's name and home directory. A library's report of a failure is left as it is, as it is what a failure is diagnosed with: H2, for one, names the database file with its full path when it cannot open it. Under Docker the file is `/data/ftdt`, which names nobody.
