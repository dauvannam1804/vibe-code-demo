---
description: "Task list for feature implementation"
---

# Tasks: Task Board

**Input**: Design documents from `/specs/001-task-board/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md

**Tests**: The examples below include test tasks. Tests are OPTIONAL - only include them if explicitly requested in the feature specification.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure per implementation plan
- [x] T002 Create `src/index.html` with basic HTML structure
- [x] T003 Create `src/style.css` with basic styles
- [x] T004 Create `src/app.js`
- [x] T005 Create `tests/unit/test-app.js`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T006 Research and decide on a testing framework for plain JavaScript.
- [x] T007 Setup the chosen testing framework.

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Create a new task (Priority: P1) 🎯 MVP

**Goal**: As a user, I want to be able to create a new task in a column so that I can track my work.

**Independent Test**: Can be fully tested by creating a task and verifying it appears in the correct column.

### Tests for User Story 1 ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T008 [US1] Write unit tests for creating a task in `tests/unit/test-app.js`

### Implementation for User Story 1

- [x] T009 [US1] Add HTML for the "Add Task" button and form in `src/index.html`
- [x] T010 [US1] Add CSS for the task creation form in `src/style.css`
- [ ] T011 [US1] Implement JavaScript to handle creating a new task and adding it to the "To Do" column in `src/app.js`
- [ ] T012 [US1] Implement JavaScript to save the new task to LocalStorage in `src/app.js`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Move a task between columns (Priority: P1)

**Goal**: As a user, I want to be able to drag and drop a task from one column to another so that I can update its status.

**Independent Test**: Can be tested by moving a task and verifying its new position.

### Tests for User Story 2 ⚠️

- [ ] T013 [US2] Write unit tests for moving a task in `tests/unit/test-app.js`

### Implementation for User Story 2

- [ ] T014 [US2] Implement drag-and-drop functionality for tasks in `src/app.js`
- [ ] T015 [US2] Implement JavaScript to update the task's status in LocalStorage when it's moved in `src/app.js`

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - View task details (Priority: P2)

**Goal**: As a user, I want to be able to click on a task to see its full details, like the description.

**Independent Test**: Can be tested by clicking a task and verifying the details are displayed.

### Tests for User Story 3 ⚠️

- [ ] T016 [US3] Write unit tests for viewing task details in `tests/unit/test-app.js`

### Implementation for User Story 3

- [ ] T017 [US3] Add HTML for the task details modal/panel in `src/index.html`
- [ ] T018 [US3] Add CSS for the task details modal/panel in `src/style.css`
- [ ] T019 [US3] Implement JavaScript to show the task details when a task is clicked in `src/app.js`

**Checkpoint**: All user stories should now be independently functional

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T020 Code cleanup and refactoring
- [ ] T021 Final testing of the entire application.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Final Phase)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 3 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks can run in parallel
- Once Foundational phase completes, all user stories can start in parallel
- All tests for a user story can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories
