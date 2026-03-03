# JavaScript Nexus Project Rubrics

## Project Roadmap
1. Beginner Project 1: Expense Tracker
2. Beginner Project 2: Quiz Engine
3. Intermediate Project 1: RegExp Form Validator
4. Intermediate Project 2: Planner with Date + Temporal Adapter
5. Intermediate Project 3: Collections Dashboard (Array/Map/Set)
6. Advanced Project 1: DOM Task Manager
7. Advanced Project 2: API Data Dashboard
8. Advanced Project 3: Debugging Lab
9. Final Capstone: NEXUS Studio

## Universal Scoring Model (100 points)
- Correctness: 30
- Code quality and conventions: 20
- Debugging quality: 15
- Architecture and modularity: 15
- UX and accessibility: 10
- Documentation and reflection: 10

## Beginner Rubric
- Must use clean syntax and readable variable names.
- Must demonstrate:
  - Conditions and loops
  - Functions with parameters/returns
  - Arrays/objects for state
  - Basic error prevention and logging
- Fail conditions:
  - `var` overuse without reason
  - Hardcoded duplicated logic
  - No input validation

## Intermediate Rubric
- Must demonstrate:
  - Scope and closure correctness
  - Reference-safe updates (no accidental mutation)
  - Set/Map usage for relevant data
  - Destructuring and iteration methods
  - Explicit error handling (`try/catch` when needed)
  - Date and Temporal-safe design
- Fail conditions:
  - Temporal/date confusion with timezone bugs
  - Regex patterns that overmatch
  - Hidden side effects in shared state

## Advanced Rubric
- Must demonstrate:
  - DOM manipulation with efficient updates
  - Event delegation strategy
  - Async UI with loading/error states
  - Debug traceability (repro steps and fix notes)
  - Responsive and accessible interactions
- Fail conditions:
  - Inline event handler sprawl
  - Repeated DOM queries with no caching strategy
  - Unhandled promise rejections

## Capstone Rubric: NEXUS Studio

### Required features
- Task board CRUD
- Filter/search
- Calendar or schedule module
- Statistics panel
- Persistent state strategy
- Error and empty-state handling

### Required technical coverage
- Arrays, objects, maps, sets
- Functions and module boundaries
- DOM + events + render logic
- Async APIs
- Errors/debugging
- Version-aware modern JS usage

### Capstone pass criteria
- 80+ overall score
- No critical runtime errors
- Accessibility pass for keyboard flow
- Demonstrated bug investigation report

