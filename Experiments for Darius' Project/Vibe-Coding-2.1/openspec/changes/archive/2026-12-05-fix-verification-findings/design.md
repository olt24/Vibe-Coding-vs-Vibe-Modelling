# Design

## Context

Devtools ends a failed restarted application with `System.exit(0)`, which hides the failure from Gradle; the packaged jar already exits with 1. `monitoring_machine` limits `machine_id` to 100 and `mqtt_topic` to 500 characters. Devtools sets `spring.h2.console.enabled=true`. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Fix the listed findings without new dependencies.

**Non-Goals:**
- Unifying Tomcat's log format (would need a dependency `PLAN.md` does not list).
- npm advisories (versions are fixed) and QoS 0 loss on a broker restart.

## Decisions

**Exit status.** `main` catches Spring's `BeansException`, which covers failing beans and a failing web server start, and calls `System.exit(1)` after Spring has printed its report. Catching every exception was rejected: devtools ends the first `main` thread by throwing its own `RuntimeException`, which must pass.

**Length limits.** Checked in the loader next to the other instance checks. The display name needs no check: it is bounded by the type name and the machine ID.

**Console.** `spring.h2.console.enabled=false` in `application.properties`, which overrides the devtools default.

**View components.** Each file is written individually. Selectors, class names and templates stay, so existing tests cover them.

**Linux.** Run `gradle build` in the CI image with the libraries of `.gitlab-ci.yml`. The README states the outcome.

## Risks / Trade-offs

- [A restart by devtools that fails after a code change now ends `bootRun` instead of waiting for the next change] -> Accepted; a visible failure is preferred, and starting again is one command.
