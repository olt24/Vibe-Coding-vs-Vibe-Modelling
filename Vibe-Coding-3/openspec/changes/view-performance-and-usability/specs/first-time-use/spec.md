# Spec Delta

## Purpose

Lets a production analyst who has never seen the application start a simulation run and open its results without help.

## ADDED Requirements

### Requirement: Path by plain labels
From the start page an analyst SHALL be able to find the simulation view, start a run with the prefilled defaults, see how to stop it, stop it and open its results from the offer shown when it ends, following plain visible labels. The defaults MUST stay those of SRS Table 3.2. (USE-1, I-20)

#### Scenario: Labels only
- **WHEN** one goes this way finding every control by its visible text
- **THEN** the results of the run that was started are shown

### Requirement: Hint about the default duration
The view at `/simulation` SHALL show a short hint that a run with the defaults takes 75 minutes and that a run can be stopped at any time with its results kept. (USE-1, I-20)

#### Scenario: Opening the view
- **WHEN** a user opens the simulation view
- **THEN** the hint is visible before anything is entered or started

#### Scenario: What the hint says holds
- **WHEN** the form holds the defaults
- **THEN** the real duration shown is 1:15:00

### Requirement: Usability with a first-time user
A person who has not seen the application SHALL be able to start a default run, stop it and open its results within 5 minutes without help, starting from `http://localhost:8080` after `gradle composeUp`. (USE-1)

#### Scenario: Observed with a person
- **WHEN** such a person is asked to do this and gets no help
- **THEN** they have the run's results open within 5 minutes
