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

## FT-DT (Fischertechnik Production Line Digital Twin)

FT-DT: Fischertechnik Production Line Digital Twin (MontiGem 7.9.0-SNAPSHOT, Spring Boot backend, Angular frontend generated from .gui models + JSweet Java). Source of truth: material/SRS - Fischertechnik Production Line Digital Twin.pdf; PLAN.md lists the steps (one OpenSpec change per step).

### Machines in process order (SRS Table 1.2)

1 SortingLine01 (SortingLine), 2 VacuumGripper02 (VacuumGripper), 3 ConveyorBelt01 (ConveyorBelt), 4 VacuumGripper01 (VacuumGripper), 5 MultiProcessing01 (MultiProcessing), 6 HighBay01 (HighBay).

### Constants (SRS Table 1.3, Java constants in `ftdt.sim.SimConstants`)

IDLE_ENERGY_USAGE 24 W, ACTIVE_ENERGY_USAGE 120 W, RESTART_ENERGY_USAGE 60 W, HEAT_THRESHOLD 20, COOLING_INTERVAL_MS 180000, OVERHEAT_TIMEOUT 30000 ms (divided by machine multiplier), RESTART_TIME 5000 ms (divided by machine multiplier), MAX_PACKETS 100, K 5, PREDICTION_RANDOM_SAMPLES 1000.

### Standing rules

1. Use exact SRS identifiers verbatim: machine names, signal names, attribute names of Table 3.1, run-parameter names of Table 3.2, and the Table 1.3 constants.
2. Machine lists in code and UI always use the process order of Table 1.2.
3. After every change to models/Ftdt.umlp run `gradle :backend:build -x test`, then the 63-byte schema check of the umlp-database-schema skill on backend/build/umlp2java/resources/Ftdt.sql; it must print nothing. Name both ends of every association with short roles.
4. No hand-written SQL or JDBC anywhere (SEC-2); all persistence goes through generated managers/DAOs/builders. Builders get all mandatory fields before build().get().
5. Backend log output uses java.util.logging (SLF4J is a no-op in MontiGem backends); @Scheduled bodies wrap everything in try/catch with a visible log line.
6. Frontend Java is JSweet-safe (no streams, no List.of, no java.io/java.nio, no threads); complex expressions are helper methods in the HWC class, not in .gui.
7. All D/O (desirable/optional) requirements are built inside the step of the capability they extend; step order follows dependencies, Must capabilities first.
8. Never edit generated code: backend/build/, frontend/build/, any ...TOP.* file. Hand-written code lives in backend/src/main/java, frontend/src/main/java, frontend/src/main/gui, models/ and tests. Plain backend logic goes in ftdt.sim, ftdt.ingest, ftdt.opt, ftdt.replay (no framework types); Spring beans live in ftdt.service (the only hand-written package in scanBasePackages).
9. Build with `gradle` (not gradlew): `gradle build -x testApp`, `gradle :backend:test`, `gradle :frontend:test`, `gradle :backend:bootRun`, `gradle :frontend:runApp`. Tests tagged `slow` run only with -PincludeSlow=true. After .gui or frontend-Java changes run `gradle :frontend:sync_gui2java2ts`; a model change needs a backend restart.
10. Every step is one OpenSpec change carried out with explore, propose, apply, verify, archive; after apply and before verify run the backend-reviewer, jsweet-reviewer and implementation-reviewer skills over the changed code.

<!-- SE-AI-TOOLBOX-MANAGED-START (DO NOT EDIT BELOW THIS LINE) -->
# Global Toolbox Rules (Profile: SWT)
*This section is managed by the se_ai_toolbox and is updated on every sync.*

The following skills have been installed by the SE AI Toolbox and are available to you:
- [cd4a-class-diagram](.agents/skills/cd4a-class-diagram/SKILL.md)

Please adhere to the guidelines specified in those skills.
<!-- SE-AI-TOOLBOX-MANAGED-END -->
