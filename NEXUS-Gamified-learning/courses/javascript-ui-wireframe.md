# JavaScript Nexus UI and UX Wireframe

## Product Goals
- Make beginners productive immediately.
- Keep advanced learners efficient.
- Make progress visible and motivating.
- Integrate coding, debugging, and practice in one screen.

## Layout Structure

### Desktop (3-column)
1. Left Sidebar
   - Level selector (Beginner, Intermediate, Advanced)
   - Lesson tree
   - Progress and badge panel
2. Center Learning Panel
   - Lesson explanation
   - Diagrams and examples
   - Step-by-step challenge instructions
3. Right Practice Panel
   - Code editor
   - Run/Test buttons
   - Output console and live preview (DOM lessons)

### Tablet
- Sidebar collapses to top drawer.
- Center + right panels stack with tab switcher.

### Mobile
- Lesson panel first.
- Editor panel second.
- Sticky bottom controls: Run, Reset, Hint, Submit.

## Core UX Features
- Dark and light mode toggle.
- Font scaling option for accessibility.
- Beginner mode:
  - Inline glossary
  - Step hints
  - Guided debug prompts
- Advanced mode:
  - Compact panels
  - Keyboard shortcuts
  - Faster test execution controls

## Interaction Flow Diagram

```text
Select Lesson
  -> Read Concept
    -> Edit Code
      -> Run/Test
        -> Inspect Output
          -> Debug Task
            -> Submit Result
              -> XP + Badge Update
```

## Gamification Placement
- Top bar: XP, streak, level.
- Sidebar: badge collection and progress bars.
- Lesson footer: challenge reward preview.
- Milestone modal: project completion and unlocks.

## Code Editor Requirements
- JavaScript syntax highlighting.
- Console pane with timestamped logs.
- Error surface with line numbers.
- Run and Reset actions.
- For DOM lessons, iframe-based preview.

## Progress Tracking Model
- Per lesson: not started, in progress, passed.
- Per topic: mastery percentage.
- Per level: unlock threshold from quizzes and projects.

## Accessibility Checklist
- Keyboard reachable controls.
- Focus visible at all times.
- Contrast-safe palette in both themes.
- ARIA labels for icon-only buttons.
- Live region for result and error announcements.

