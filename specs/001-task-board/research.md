# Research: Task Board

This document records the research and decisions made for the task board feature.

## Testing Framework

**Task**: Research testing frameworks for a plain JavaScript application.

**Findings**: Jasmine is a behavior-driven development (BDD) framework for testing JavaScript code. It does not depend on any other JavaScript frameworks. It does not require a DOM. And it has a clean, obvious syntax so that you can easily write tests.

**Decision**: Use Jasmine for unit testing.

**Rationale**: Jasmine is a popular BDD testing framework for JavaScript that has no external dependencies. It includes a test runner and an assertion library.

**Alternatives considered**: Building a custom testing setup using Node.js's standard library.
