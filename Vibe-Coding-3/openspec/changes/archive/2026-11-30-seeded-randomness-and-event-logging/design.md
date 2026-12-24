# Design

## Context

`RandomConfig` already provides the one `java.util.Random`, used by the engine for colours and by the optimization for candidates; it has no seed setting. The only other random source of the backend makes the MQTT client ID. `RunService` logs a start with T and speed, and an end only once it is stored, without a reason; it gives the engine no overheating listener, which the engine already offers. `MqttSubscriber` logs the four connection changes and the first failure once per outage, with the configured address as it is; its start-up error and `Database`'s repeat the address too. SLF4J Simple 1.7.10 keeps the stream it started with. PLAN.md step 20 and the Decisions "Logging" and "Random numbers" are binding. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- A secret in an address cannot reach the log through any message the backend writes.
- The log tests read what the application really prints.

**Non-Goals:**
- Making runs that are stopped by hand repeatable: how many packages they have depends on when the stop arrives, which is no part of a seed.
- Logging levels, formats or files beyond what the requirement names.

## Decisions

### Seed
A setting `ftdt.random.seed` of type `Long`, bound like the other settings; Spring binds an empty value to nothing, so unset, empty and an empty environment variable all mean a random seed. A value that is no whole number stops the start with Spring's binding error.

### Keeping other sources out
A test searches the sources of `simulation/` and `optimization/` for other ways to get random values. The client ID is made in `ingestion/` and stays random: it is part of neither, and two backends must not share it.

### The end is logged when it happens
`RunService` notes why a run ends where it ends it, and logs the line there, before storing: an end that cannot be stored is an end all the same, and its line must not wait or be lost if the backend gives up. A run whose simulated time is T ended because it reached T, whatever asked for the end. The line saying that the run is stored stays, as its own line.

### Overheating
The engine's listener logs one line per event at INFO, on the run thread, with the simulated time in seconds. A run of a year can give thousands of lines; the requirement asks for each.

### Hiding secrets in addresses
One small function gives an address as it may be shown: whatever stands between `://` and the last `@` is replaced, so is everything from the first `?` or `#`, and so are the values of JDBC settings whose name speaks of a user, password, secret, token or key. It hides more rather than less. Where an address had something to hide, the causes that the library reports are shown only as their kind of error, because their text may quote the address; the start-up error then carries no cause.
Alternative: removing the secret strings from the library's texts — rejected: it depends on knowing every form the library may write them in.

### Reading the log in tests
Tests start the application in a Java process of its own and read its output, as the durability test already starts one. That is also the only way to end it orderly from outside on Windows: a small main class closes the application when a line arrives on its input. The broker of these tests is the existing stand-in.
Alternative: capturing `System.err` in the test's process — rejected: the logger holds the stream it started with, so what is captured depends on what ran before.

### Repeatability test
Two applications in one process, each with its own empty database, run the same sequence: runs that end by themselves at speed 500 and optimization requests between them. Their stored package colours and the answers' text are compared.

## Risks / Trade-offs

- [Repeatability holds only for the same order of draws] → a run that is active while suggestions are computed draws from the same generator, and the order then depends on timing; PLAN.md's "same sequence of operations" and the README mean operations one after the other.
- [Over-hiding makes an address with `@` or `?` less useful in the log] → only addresses that carry such parts; host and port stay when there is nothing after them to hide.
