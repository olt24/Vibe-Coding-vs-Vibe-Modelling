<!-- SE-AI-TOOLBOX-PROFILE-CONTEXT-START (DO NOT EDIT THIS MANAGED BLOCK) -->
# MontiGem Profile Context

> **IMPORTANT NOTICE FOR DEVELOPERS:**
> Please ALWAYS document the specific context of this project in the editable project context below. AI agents read AGENTS.md on every request. If domain knowledge, terminology, or deviating architectural rules are missing there, the AI will make wrong assumptions.

You are an AI agent working on a MontiGem project. The general framework rules are not repeated here — they live in the skills installed below this section (start with `montigem-developer`, which orchestrates the rest). Read them before planning or editing.
<!-- SE-AI-TOOLBOX-PROFILE-CONTEXT-END -->

# Project Context

*This section is intentionally editable. Document the specifics of exactly this project here: domain knowledge, terminology, external systems, special workflows, and architectural deviations from the installed MontiGem skills.*

- **DTPS, a digital twin of a production line.** Requirements: `material/SRS — Digital Twin of a Production Site.pdf`. `PLAN.md` holds the decisions, interpretations and steps; each step is one OpenSpec change run through explore, propose, apply, verify and archive.
- **Sources vs. build.** Write code only under `models/`, `*/src/` and the project files. `frontend/build/hwc` and `frontend/build/app/hwc` are junctions onto `frontend/src/main/gui`. The plugin's `setupFrontend` once deleted edited `.gui`/`.scss` sources through the second one; `unlinkGuiSources` in `frontend/build.gradle` prevents that and must stay. `StylesheetsTest` fails if a required stylesheet is missing.
- **Backend-only Java** is annotated `@jsweet.lang.Erased`, otherwise it is transpiled for the frontend (a JSweet crash can leave the build green). `DtpsMock` is hand-written and must not be erased.
- **Services and runs.** UI changes to runs only go through the `SimulationService` commands (`backend/src/main/java/dtps/commands`, `dtps.runs`). An enum parameter of a service method generates code that does not compile; pass its name as `String`. One `.gui` file cannot call a method with two different literals (`0x0001D`). Method names such as `delete` or `save` clash with built-ins, and a method cannot be named like an instance. In a component class, put private helpers of the `.gui` methods into `gui.logic`: calls to them from those methods get extra observer arguments and break the Angular build. Lists of an abstract class need an override in `DtpsMock`. A test client that must see objects created after its first list query executes `<Class>_subscribeManagerEvents`, as pages do.
- **Live lists (found in the browser, not by the mock tests).** A page's `List` of domain objects grows in place: a child component given that list does not recompute, so pass it a copy made by a page method. `GemTable` with rows from `@iterate` loses rows and throws when the loop changes; build such lists from `GemColumn`/`GemRow`. A loop method does not observe object attributes: decide state-dependent visibility with a `@guard` per row.
- **Edits of listed objects.** A loop or hand-written method over a list is not recalculated when an attribute of a listed object changes; `gui/scheduling/ScheduleWatch` reads them by path and raises a revision.
- **Stale translation.** A build once kept the old TypeScript after a Java change confined to an annotation; `gradle :frontend:gui2java2ts --rerun` forces it.
- **GUI generator limits.** A method call cannot be the argument of a child component or of another call (`0x00014`): pass the values and compute in the child. A value that appears later (an optional association) is shown by a child component behind a `@guard`, so that its attributes are read by path.
- **Component parameters arrive late** in the browser: hand-written methods that read a domain parameter must accept null. **TypeScript overrides** (`gui/common/File*Button`) carry their own `.html`, `.scss` and `.ts`; the generated class becomes their base.
- **Inputs.** Input components set full width inline: give them a `width` and their `GemRow` `wrap = "wrap"`. Theme input colours need the `:not(#theme)` rules in `styles.scss`. `styles.scss` changes need a build and a UI restart. `GemText` sets font settings inline (a bold rule needs `!important`) and has no weight parameter.
- **Date and time inputs** hand over `yyyy-MM-ddTHH:mm:ss` even for `inputType` `date` or `time`; take the part needed.
- **Charts.** Register a chart type's serialisers in `app.component.ts`. Do not fix the height around a `GemLineChart` (the legend overflows); its legend needs theme colours. `GemTimeSeriesChart` has no `chartType` in this version, and its axis labels need theme colours.
- **Theme.** The MontiGem version in use has no theme colour properties and no dark mode; the app declares its own with `light-dark()` in `frontend/config/src/styles.scss`.
- **Running.** Start the backend before the UI. A running UI does not regenerate changed `.gui` files. `GemButton` does not bind `routerLink` in this version; use `GemNavItem` for links.
- **Starting the backend in a test** (`EndToEndBrokerTest`): Spring Shell reads the arguments of `SpringApplication.run` as shell commands, so set system properties instead and switch the shell runners off; Spring's start drops log handlers added before it.
- **Windows.** `quiet-gradle.py` calls `gradle`, which Python does not resolve to `gradle.cmd`; the launcher must be resolved first, or run Gradle directly.

<!-- SE-AI-TOOLBOX-MANAGED-START (DO NOT EDIT BELOW THIS LINE) -->
# Global Toolbox Rules (Profile: MontiGem-Full)
*This section is managed by the se_ai_toolbox and is updated on every sync.*

The following skills have been installed by the SE AI Toolbox and are available to you:
- [backend-reviewer](.agents/skills/backend-reviewer/SKILL.md)
- [cd4a-class-diagram](.agents/skills/cd4a-class-diagram/SKILL.md)
- [gui-generated-artifacts](.agents/skills/gui-generated-artifacts/SKILL.md)
- [implementation-reviewer](.agents/skills/implementation-reviewer/SKILL.md)
- [jsweet-reviewer](.agents/skills/jsweet-reviewer/SKILL.md)
- [monticore-top-mechanism](.agents/skills/monticore-top-mechanism/SKILL.md)
- [montigem-charts](.agents/skills/montigem-charts/SKILL.md)
- [montigem-component-catalog](.agents/skills/montigem-component-catalog/SKILL.md)
- [montigem-developer](.agents/skills/montigem-developer/SKILL.md)
- [montigem-gui-dsl](.agents/skills/montigem-gui-dsl/SKILL.md)
- [montigem-gui-recipes](.agents/skills/montigem-gui-recipes/SKILL.md)
- [montigem-jsweet](.agents/skills/montigem-jsweet/SKILL.md)
- [montigem-patterns-pitfalls](.agents/skills/montigem-patterns-pitfalls/SKILL.md)
- [montigem-playwright](.agents/skills/montigem-playwright/SKILL.md)
- [montigem-styling](.agents/skills/montigem-styling/SKILL.md)
- [montigem-testing](.agents/skills/montigem-testing/SKILL.md)
- [quiet-gradle](.agents/skills/quiet-gradle/SKILL.md)
- [umlp-generated-artifacts](.agents/skills/umlp-generated-artifacts/SKILL.md)

Please adhere to the guidelines specified in those skills.
<!-- SE-AI-TOOLBOX-MANAGED-END -->
