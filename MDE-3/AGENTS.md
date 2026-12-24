<!-- SE-AI-TOOLBOX-PROFILE-CONTEXT-START (DO NOT EDIT THIS MANAGED BLOCK) -->
# SWT Profile Context

> **IMPORTANT NOTICE FOR DEVELOPERS:**
> Please ALWAYS document the specific context of this project in the editable project context below. AI agents read AGENTS.md on every request. If domain knowledge, terminology, or deviating rules are missing there, the AI will make wrong assumptions.

You are an AI agent working in the context of the lecture Softwaretechnik (SWT) of the
Software Engineering chair at RWTH Aachen: exercises, sample solutions, grading aids and
teaching material. The rules of the lecture are not repeated here — they live in the skills
installed below this section. Start with `swt-klassendiagramme` for anything that touches
class diagrams (creating, reviewing, criticising, CD4A): it carries the lecture's notation and
is the reference for exercises, sample solutions and grading. Use `cd4a-class-diagram` only
when a `.cd` or `.umlp` file for the MontiCore/MontiGem toolchain is read or written; it adds
toolchain constructs (`umlp`, singleton services with methods) that the lecture deliberately
leaves out. Where the two differ, the lecture skill wins for lecture material. Cite the
lecture as the skills do (`Deckname:Foliennummer`).
<!-- SE-AI-TOOLBOX-PROFILE-CONTEXT-END -->

# Project Context


*This section is intentionally editable. Document the specifics of exactly this project here: domain knowledge, terminology, external systems, special workflows, and architectural deviations from the installed MontiGem skills.*

FT-DT (Fischertechnik Production Line Digital Twin). Source of truth: material/SRS - Fischertechnik Production Line Digital Twin.pdf; plan: PLAN.md (one OpenSpec change per step). Only material/simple_process.csv (M-1) is used.
Stack: MontiGem 7.9.0-SNAPSHOT (Spring Boot backend, Angular frontend from .gui + JSweet Java), Java 21, Gradle (use `gradle`, not `gradlew`), H2 file DB locally, PostgreSQL in Compose, Eclipse Paho MQTT v3, Mosquitto.
Hand-written code only in backend/src/main/java, frontend/src/main/java, frontend/src/main/gui, models/ and tests. Never edit backend/build, frontend/build or generated ...TOP files. models/Ftdt.umlp is the single source of truth for domain data; a model change needs a backend restart.
Backend plain Java lives in packages ftdt.sim, ftdt.ingest, ftdt.opt, ftdt.replay (no framework types); Spring beans live in ftdt.service (the only hand-written scanBasePackages entry).
Commands: `gradle build -x testApp`, `gradle :backend:test`, `gradle :frontend:test`, `gradle :backend:bootRun`, `gradle :frontend:runApp`, `gradle :frontend:sync_gui2java2ts`. Slow tests carry the JUnit tag `slow`, run only with -PincludeSlow=true.

Replay source (stand-in for the line, publishes M-1): `gradle :backend:bootJar`, then `java -Dloader.main=ftdt.replay.ReplayMain -cp backend/build/libs/backend-7.9.0-SNAPSHOT.jar org.springframework.boot.loader.PropertiesLauncher` with MQTT_BROKER_URL, REPLAY_FILE (default material/simple_process.csv), REPLAY_ENABLED, REPLAY_REPETITIONS. Local broker: `docker run --rm -p 1883:1883 eclipse-mosquitto:2 mosquitto -c /mosquitto-no-auth.conf`.

Machines in process order (SRS Table 1.2): SortingLine01 (SortingLine), VacuumGripper02 (VacuumGripper), ConveyorBelt01 (ConveyorBelt), VacuumGripper01 (VacuumGripper), MultiProcessing01 (MultiProcessing), HighBay01 (HighBay).
Constants (SRS Table 1.3, in ftdt.sim.SimConstants): IDLE_ENERGY_USAGE 24 W, ACTIVE_ENERGY_USAGE 120 W, RESTART_ENERGY_USAGE 60 W, HEAT_THRESHOLD 20, COOLING_INTERVAL_MS 180000, OVERHEAT_TIMEOUT 30000 ms (divided by the machine multiplier), RESTART_TIME 5000 ms (divided by the machine multiplier), MAX_PACKETS 100, K 5, PREDICTION_RANDOM_SAMPLES 1000.

Standing rules for every step:
1. Use exact SRS identifiers verbatim: machine names, signal names, Table 3.1 attribute names, Table 3.2 run-parameter names and the Table 1.3 constants (as Java constants in ftdt.sim.SimConstants).
2. Machine lists in code and UI always use the process order of Table 1.2.
3. After every change to models/Ftdt.umlp run `gradle :backend:build -x test`, then the 63-byte schema check of the umlp-database-schema skill on backend/build/umlp2java/resources/Ftdt.sql; it must print nothing. Name both ends of every association with short roles.
4. No hand-written SQL or JDBC anywhere (SEC-2); all persistence goes through generated managers, DAOs and builders. Builders get all mandatory fields before build().get().
5. Backend logging uses java.util.logging (SLF4J is a no-op in MontiGem backends); @Scheduled bodies wrap everything in try/catch with a visible log line.
6. Frontend Java is JSweet-safe (no streams, no List.of, no java.io/java.nio, no threads); complex expressions are helper methods in the HWC class, not in .gui.
7. All "D"/"O" requirements are built inside the step of the capability they extend; step order follows dependencies.
8. Backend-only classes (plain Java in ftdt.sim, ftdt.ingest, ftdt.opt, ftdt.replay) carry @jsweet.lang.Erased, because the frontend JSweet run also transpiles backend sources and fails otherwise. Domain types are imported in .gui with the diagram name (import Ftdt.X;).
9. Workflow: each PLAN.md step is one OpenSpec change run through explore, propose, apply, verify, archive; the backend-reviewer, jsweet-reviewer and implementation-reviewer skills run after apply and before verify.
GUI build notes: a new or changed .scss is only applied if frontend/build/hwc is a junction to frontend/src/main/gui; a stale empty directory of that name makes the plugin skip it ("Symlink already exists") and the component is generated with styleUrls: [] - delete the empty directory and run `gradle :frontend:sync_gui2java2ts`. Chart components redraw their whole animated SVG at every change of their data object: return the same object while the data is unchanged and rebuild at most every few seconds (see Monitoring.getChartData). The component catalog skill lists chartType for GemTimeSeriesChart, this framework version has none. Frontend LocalDateTime getters and chart axes show UTC, one hour behind local time here.
DANGER when starting the frontend: `gradle :frontend:runApp` re-runs setupFrontend, which rebuilds frontend/build/app; frontend/build/app/hwc and frontend/build/hwc are junctions to frontend/src, so that rebuild can delete hand-written files under frontend/src/main/gui (lost twice: Start.gui in step 06, Monitoring.gui, Monitoring.scss, NavContainer.gui and AppGemRouting.ts in step 08). Before every `runApp` (and after any run that failed oddly) remove both junctions with `cmd //c "rmdir frontend\\build\\app\\hwc"` and `cmd //c "rmdir frontend\\build\\hwc"` (this removes only the link); the plugin recreates them. Keep a copy of frontend/src before such runs.
Environment notes: quiet-gradle.py cannot launch the Scoop gradle shim on this Windows machine, so run `gradle ... --console=plain > build/task-logs/x.log` directly. The H2 file DB is created relative to the backend working directory (backend/data/ftdt).

<!-- SE-AI-TOOLBOX-MANAGED-START (DO NOT EDIT BELOW THIS LINE) -->
# Global Toolbox Rules (Profile: SWT)
*This section is managed by the se_ai_toolbox and is updated on every sync.*

The following skills have been installed by the SE AI Toolbox and are available to you:
- [cd4a-class-diagram](.agents/skills/cd4a-class-diagram/SKILL.md)

Please adhere to the guidelines specified in those skills.
<!-- SE-AI-TOOLBOX-MANAGED-END -->
