# Design

## Context

`SimulationConfig` makes the one `Random` bean; the run service gives it to each engine, which draws a colour per package as simulated time reaches its creation, and the optimization service draws its candidates from it. The engine already tells an `OverheatListener` of every overheating. `MqttMessageCallback` logs connections and losses, and the connector logs a first failure once. SLF4J Simple writes the log. Spring Boot's start-up lines include the host name, the account name and paths.

## Goals / Non-Goals

**Goals:** reproducible results under stated conditions; each MAI-1 event once; nothing secret or personal in the log.

**Non-Goals:** repeating a stopped run exactly; a second generator; a log format, file or level configuration; changing what other errors log.

## Decisions

**The seed is read as text.** Compose passes an empty variable when none is set, so a blank value means unset. Otherwise it must be a whole number that fits a `long`, or the start fails naming `ftdt.random.seed`. The start logs "seeded with N" or "seeded randomly"; the seed is not secret, and a test result can only be repeated by whoever knows it.

**Reproducibility has two conditions.** All draws come from one generator in the order they happen. A run that reaches T always draws the same number of colours; a stopped run draws as many as had been created when the stop arrived, which depends on real time, and suggestions requested during a run interleave with its draws by timing. A generator of each run's own would remove both, and PLAN.md rules it out. The README states the conditions.

**Run lines come from the run service**, which knows why a run ends. The start line is written once the run has begun, with the parameters as they were given. The end line is written after the attempt to store, so that it can say whether it succeeded, at WARN if not. The reason is "reached T" whenever the simulated time is T, also for a stop or shutdown that arrives after it; else "stopped" or "shutdown" by what ended it. A run given up because the engine failed keeps its ERROR line, which names it, and gets no end line: none of the three reasons is true of it.

**Overheating** is logged by a listener the run service gives the engine, at INFO. The simulated time is shown as seconds from the start with milliseconds, and as h:mm:ss. The engine calls the listener on the run thread; logging writes to the console only. A long run with many events writes many lines, spread over its real duration.

**Broker lines once each.** The existing lines already satisfy this, so the code is unchanged. A comment in the connection code says Paho also reports a loss when the broker refuses a login, which would have logged a loss that never was on every retry. Probes of the library did not bear that out for the cases tried: 40 refused logins, and a server closing 20 connections before answering, gave no report, and a whole application against a refusing broker logs only the real losses. A guard that reports a loss only after a reported connection was dropped: it could swallow a real loss that comes before the report of the connection. The real-output test covers a refused login at the start and after each loss.

**Nothing personal.** `spring.main.log-startup-info=false` turns off Spring Boot's "Starting …" and "Started …" lines; the other start-up lines stay. `MqttProperties.toString` hides the user name too. What exceptions say about a broker address is tested with credentials in it, not assumed. The log tests capture the real output of a whole application.

**The home folder is filtered from the console.** Verification found that any failed start still named the account: Spring's trace gives the folder each component was loaded from, and H2 the path of its file. Libraries can put paths into any message, and SLF4J Simple has no way to change one. `main` therefore wraps the console streams before anything logs: complete lines are passed on with the home folder, in any spelling of its separators, written as `~`. Traces and diagnoses stay as they are. Only the home folder is filtered, not the bare account name, which as in `root` can be an ordinary word. Alternatives: a failure analyzer in place of the trace, which loses it and covers only failed starts; another logging library, which the stack rules out.

## Risks / Trade-offs

- [Without "Started … in N s" the log no longer shows the start-up time] → the line "Tomcat started on port 8080" still shows when it is up.
- [A message could name the account outside its home folder, such as a project folder named after a person elsewhere on the disk] → only the home folder can be told apart reliably.
- [Reproducibility depends on conditions] → stated in the README and in the spec.
