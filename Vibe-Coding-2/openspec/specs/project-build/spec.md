# project-build Specification

## Purpose

Defines how FT-DT is built, tested and started, so that developers and CI get the same result from the same commands on the fixed technology stack.

## Requirements

### Requirement: Fixed technology stack
The backend SHALL be written in Java 21 with Spring Boot 2.7.18 and built with Gradle 8 (CON-1). The UI SHALL be an Angular 17.3 single-page application written in TypeScript 5.2.2 (CON-2). Stack versions SHALL be those fixed in PLAN.md, and the backend SHALL NOT depend on stack items that PLAN.md marks as unused.

#### Scenario: Backend dependencies
- **WHEN** the backend's runtime dependencies are resolved
- **THEN** Spring Boot is 2.7.18, the only logging binding is SLF4J Simple 1.7.10, and there is no webflux, Spring Shell, PostgreSQL driver, java-jwt or Spring Security artifact

#### Scenario: UI dependencies
- **WHEN** the UI packages are installed from the committed lock file
- **THEN** Angular and Angular Material are 17.3, TypeScript is 5.2.2, RxJS is 7.8, Zone.js is 0.14, Plotly is 2.18.1 and Font Awesome is 4.7.0

### Requirement: Self-contained Gradle build
`gradle build` SHALL build the UI and the backend with only JDK 21 and Gradle 8 installed, downloading Node, npm packages and browsers itself. The repository SHALL NOT contain a Gradle wrapper.

#### Scenario: Full build
- **WHEN** a developer runs `gradle build` on a machine with network access
- **THEN** the build passes and the application archive contains the production build of the UI

#### Scenario: No wrapper
- **WHEN** the repository is searched for `gradlew`, `gradlew.bat` and `gradle/wrapper/`
- **THEN** none of them exists

### Requirement: Test suites run from Gradle
`gradle build` SHALL run the JUnit tests, the Karma tests in headless Chrome and the browser tests, and SHALL fail if any of them fails. `gradle test` SHALL run the JUnit tests without an MQTT broker or Docker. `gradle testApp` SHALL run only the browser tests, which start the application themselves.

#### Scenario: All suites in a full build
- **WHEN** `gradle build` runs
- **THEN** at least one JUnit test, one Karma test and one browser test execute

#### Scenario: Browser smoke test
- **WHEN** `gradle testApp` runs while no application is running
- **THEN** the test starts the application on a random port and finds the app shell at `/` and at a deep link

### Requirement: CI build
The repository SHALL contain a GitLab CI definition that runs `gradle build -x testApp` on a Gradle 8, JDK 21 image. That command SHALL run the JUnit and Karma tests and SHALL NOT run the browser tests.

#### Scenario: CI command
- **WHEN** `gradle build -x testApp` runs
- **THEN** the build passes, JUnit and Karma tests execute, and no browser test executes

### Requirement: Start and documentation
`gradle bootRun` SHALL start the application with the current UI on `http://localhost:8080`. The `README.md` SHALL document the build, test and start commands of PLAN.md that work at the current stage of the build.

#### Scenario: Start the application
- **WHEN** a developer runs `gradle bootRun`
- **THEN** the UI and the API are available at `http://localhost:8080`
