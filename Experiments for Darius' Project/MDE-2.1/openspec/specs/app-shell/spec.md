# app-shell Specification

## Purpose

Defines how users enter and move around the DTPS web application: the views it offers, the start view, navigation, open access in a trusted network, and a consistent theme.

## Requirements

### Requirement: Dashboard and three areas of two views
The UI SHALL be an Angular single-page application that offers a home dashboard and three areas with two views each: Monitoring (overview, machine flow), Simulation (overview, comparison) and Scheduling (overview, time planning). Each of the seven views SHALL show a heading that identifies it.

#### Scenario: Each view is addressable
- **WHEN** a user opens the address of any of the seven views
- **THEN** the application shows that view with its own heading

### Requirement: Every view is reachable from every view
Every view SHALL show navigation that leads to all seven views, grouped by home dashboard, Monitoring, Simulation and Scheduling.

#### Scenario: Navigating between views
- **GIVEN** any of the seven views is open
- **WHEN** the user selects a navigation entry
- **THEN** the application shows the selected view
- **AND** the navigation with all seven entries is still shown

### Requirement: Application opens on the monitoring overview
The application SHALL open on the monitoring overview when it is entered without a view address.

#### Scenario: Empty address
- **WHEN** a user opens the application root address
- **THEN** the monitoring overview is shown

### Requirement: No login
The application SHALL NOT require a login or any user account, because it is meant for a trusted local network.

#### Scenario: First visit
- **WHEN** a user opens the application for the first time
- **THEN** the monitoring overview is shown without a login page or credential prompt

### Requirement: MontiGem theme
The UI SHALL be styled by the MontiGem theme, applied in the application's global stylesheet.

#### Scenario: Themed views
- **WHEN** any view is shown
- **THEN** its navigation and content use the theme's colours and typography

### Requirement: No tutorial content
The application SHALL NOT contain pages, routes, branding, images or demo data of the car-rental tutorial it was built from.

#### Scenario: Browsing the application
- **WHEN** a user visits every view
- **THEN** no car-rental text, picture or logo is shown
- **AND** the browser tab title names DTPS
