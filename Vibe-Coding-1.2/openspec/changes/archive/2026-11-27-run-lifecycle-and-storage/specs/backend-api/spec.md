# Spec Delta

## ADDED Requirements

### Requirement: No changes from other sites
A request under `/api` with a method that can change something (POST, PUT, PATCH or DELETE) whose `Origin` header names another origin than FT-DT's own SHALL be refused with 403 and `{"message": "..."}`, without effect. Requests without an `Origin` header, as from command-line tools, are not affected.

#### Scenario: Another site's page
- **WHEN** a browser page of another origin posts a request to start or stop a run
- **THEN** the answer is 403 with a message, and no run starts or stops

#### Scenario: Own page and tools
- **WHEN** a page served by FT-DT, or a client that sends no `Origin`, posts such a request
- **THEN** it is handled normally
