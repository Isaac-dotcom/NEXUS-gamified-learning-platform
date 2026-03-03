const XP_PER_LESSON = 45;
const XP_PER_PROJECT = 120;
const XP_PER_LEVEL = 180;
const STORAGE_KEY = "nexusJsMasteryV3";

const SKILLS = ["Core", "Logic", "Data", "ModernJS", "DOM", "Debugging"];

function lesson(config) {
  return { ...config, kind: "lesson", xp: XP_PER_LESSON };
}

function project(config) {
  return { ...config, kind: "project", boss: true, xp: XP_PER_PROJECT };
}

const COURSE_LEVELS = [
  {
    id: "beginner",
    number: 1,
    label: "Beginner",
    title: "JavaScript Foundations",
    color: "#22d3ee",
    objective: "Build accurate mental models for syntax, values, control flow, and core data structures.",
    syllabus: [
      "JS Introduction",
      "Syntax",
      "Variables",
      "Data Types",
      "Operators",
      "If Conditions",
      "Loops",
      "Strings",
      "Numbers",
      "Functions",
      "Scope",
      "Arrays",
      "Objects",
      "Math",
      "Dates",
      "Basic Debugging"
    ],
    miniProjects: [
      "Expense Splitter (functions + arrays + objects)",
      "Habit Tracker Day Counter (dates + loops)",
      "Tip Calculator UI Logic (conditions + numbers)"
    ],
    lessons: [
      lesson({
        id: "b1",
        title: "JS Intro and Syntax",
        skill: "Core",
        explanation:
          "JavaScript is the behavior layer of the web. Think of HTML as structure, CSS as presentation, and JS as logic and interaction. Syntax is the grammar that lets the engine parse your intent.",
        visual:
          "Mental model: Browser -> JS Engine -> Execute statements in order -> Update memory/output.",
        example:
          "// valid syntax\nconst courseName = 'NEXUS';\nconsole.log(courseName);",
        practice: [
          "Create two constants and print both.",
          "Add a comment explaining one line.",
          "Break one line intentionally, then fix it."
        ],
        challenge: "Create a variable called learnerName and print: Welcome, <name>!",
        mistakes: [
          "Missing quotes around text values.",
          "Forgetting closing brackets or parentheses.",
          "Using reserved keywords as variable names."
        ],
        debugTips: [
          "Run code one statement at a time.",
          "Read the first error line, not the last line of file.",
          "Use console.log before and after critical lines."
        ],
        realWorld: "Feature flags and startup configs are usually read and logged during app boot.",
        starter:
          "const learnerName = 'Ari';\n// Write your welcome message below\nconsole.log('Welcome, ' + learnerName + '!');",
        quiz: {
          type: "choice",
          prompt: "Which declaration is modern and block-scoped?",
          options: ["let score = 0;", "score let = 0;", "var: score = 0"],
          answer: "let score = 0;"
        }
      }),
      lesson({
        id: "b2",
        title: "Variables, Data Types, and Operators",
        skill: "Core",
        explanation:
          "Variables store values in memory. Data types define behavior of values. Operators transform or compare values. Prefer const by default, let when reassignment is needed.",
        visual:
          "Memory box analogy: each variable is a labeled box pointing to a value.",
        example:
          "const points = 10;\nlet bonus = 5;\nconst total = points + bonus;\nconsole.log(total === 15);",
        practice: [
          "Create one string, one number, one boolean.",
          "Use typeof on each value.",
          "Compare two values using ===."
        ],
        challenge: "Build a score formula: base + streak * 2.",
        mistakes: [
          "Using == and getting type coercion surprises.",
          "Reassigning const variables.",
          "Concatenating strings and numbers unintentionally."
        ],
        debugTips: [
          "Log both value and typeof.",
          "Use template literals for readable output.",
          "Keep calculations in small named steps."
        ],
        realWorld: "Pricing engines and analytics counters rely on accurate numeric operations.",
        starter:
          "const base = 12;\nconst streak = 4;\nconst finalScore = base + streak * 2;\nconsole.log(finalScore);",
        quiz: {
          type: "choice",
          prompt: "What does typeof 42 return?",
          options: ["number", "int", "numeric"],
          answer: "number"
        }
      }),
      lesson({
        id: "b3",
        title: "If Conditions and Loops",
        skill: "Logic",
        explanation:
          "Conditionals choose a path. Loops repeat a pattern. Think in decision trees and iteration boundaries.",
        visual:
          "Decision flow: if (condition) -> branch A, else -> branch B. Loop flow: init -> test -> run -> update.",
        example:
          "for (let i = 1; i <= 3; i++) {\n  if (i % 2 === 0) console.log(i + ' even');\n}",
        practice: [
          "Write an if/else for pass/fail score.",
          "Loop over numbers 1..5 and print each.",
          "Use continue to skip one value."
        ],
        challenge: "Print only odd numbers between 1 and 10.",
        mistakes: [
          "Infinite loops due to missing increment.",
          "Using assignment (=) inside conditions by mistake.",
          "Off-by-one loop conditions."
        ],
        debugTips: [
          "Print loop index every iteration.",
          "Test boundary values first and last.",
          "Start with a smaller loop range."
        ],
        realWorld: "Rendering paginated items, validation checks, and filtering lists all use conditions and loops.",
        starter:
          "for (let i = 1; i <= 10; i++) {\n  // print odd numbers only\n}",
        quiz: {
          type: "short",
          prompt: "Keyword used for counter-based loop?",
          accepted: ["for"]
        }
      }),
      lesson({
        id: "b4",
        title: "Strings, Numbers, Math, and Dates",
        skill: "Data",
        explanation:
          "Strings represent text, numbers represent quantities, Math provides utilities, and Date handles time. Keep formatting separate from raw values.",
        visual:
          "Text and number pipelines: input -> parse -> calculate -> format -> display.",
        example:
          "const amount = Number('12.5');\nconst tax = Math.round(amount * 0.18 * 100) / 100;\nconsole.log(new Date().getFullYear(), tax);",
        practice: [
          "Convert a string number to Number.",
          "Round a value to 2 decimals.",
          "Print current month using Date."
        ],
        challenge: "Create a simple countdown: days left to next month.",
        mistakes: [
          "Treating string numbers as real numbers without conversion.",
          "Comparing formatted dates as plain strings.",
          "Floating-point precision assumptions."
        ],
        debugTips: [
          "Use Number.isNaN checks after parsing.",
          "Log intermediate arithmetic steps.",
          "Keep date calculations in UTC when possible."
        ],
        realWorld: "Invoices, subscription cycles, and reward timers depend on precise number/date handling.",
        starter:
          "const input = '19.99';\nconst price = Number(input);\nconsole.log('Price parsed:', price);",
        quiz: {
          type: "choice",
          prompt: "Best way to convert '42' to number?",
          options: ["Number('42')", "'42' + 0", "toNumber('42')"],
          answer: "Number('42')"
        }
      }),
      lesson({
        id: "b5",
        title: "Functions, Scope, Arrays, and Objects",
        skill: "Data",
        explanation:
          "Functions package reusable logic. Scope decides where variables are visible. Arrays model ordered collections and objects model labeled records.",
        visual:
          "Function as machine: input -> transformation -> output. Array as shelf, object as profile card.",
        example:
          "function levelUp(user) {\n  return { ...user, level: user.level + 1 };\n}\nconst team = [{ name: 'Mia', level: 1 }];\nconsole.log(levelUp(team[0]));",
        practice: [
          "Write a function that adds two numbers.",
          "Create an array of 3 skills and loop them.",
          "Create an object for user profile."
        ],
        challenge: "Build a function that returns top scorer from an array of score objects.",
        mistakes: [
          "Mutating objects accidentally when copy is expected.",
          "Using global variables instead of function parameters.",
          "Confusing dot notation and bracket notation."
        ],
        debugTips: [
          "Log function inputs and outputs.",
          "Use ...spread for shallow copies.",
          "Check variable visibility by logging inside and outside blocks."
        ],
        realWorld: "Most product features are made of small reusable functions over arrays/objects.",
        starter:
          "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        quiz: {
          type: "choice",
          prompt: "Best structure for user profile with named fields?",
          options: ["Object", "Array", "String"],
          answer: "Object"
        }
      }),
      lesson({
        id: "b6",
        title: "Basic Debugging Workflow",
        skill: "Debugging",
        explanation:
          "Debugging is a repeatable process: reproduce, isolate, inspect, fix, verify. Do not guess; gather evidence.",
        visual:
          "Debug loop: Reproduce -> Observe -> Hypothesize -> Patch -> Retest.",
        example:
          "const items = [1, 2, 3];\nconsole.log('length', items.length);\nconsole.table(items);",
        practice: [
          "Trigger one intentional error and read the message.",
          "Log a variable before and after mutation.",
          "Use debugger statement in code."
        ],
        challenge: "Fix a function returning NaN due to missing numeric conversion.",
        mistakes: [
          "Changing multiple things at once.",
          "Ignoring browser console warnings.",
          "Not testing edge cases after fix."
        ],
        debugTips: [
          "Use breakpoints for branch-heavy code.",
          "Check assumptions with tiny test inputs.",
          "Keep a short bug note: cause, fix, regression check."
        ],
        realWorld: "Production incidents are solved by disciplined debugging under time pressure.",
        starter:
          "function toTotal(a, b) {\n  return a + b; // Why can this become '23'?\n}\nconsole.log(toTotal('2', 3));",
        quiz: {
          type: "short",
          prompt: "DevTools panel mainly used for runtime logs?",
          accepted: ["console"]
        }
      }),
      project({
        id: "bp1",
        title: "Level Project: Style Your First Interactive Tool",
        skill: "Core",
        explanation:
          "Build a Score and Tip Calculator with conditions, loops, functions, arrays, and objects.",
        visual:
          "UI flow: input -> validation -> compute -> display -> history list update.",
        example:
          "const history = [];\nfunction addEntry(entry) { history.push(entry); }",
        practice: [
          "Add form inputs for amount and service quality.",
          "Calculate tip with if/else.",
          "Store latest 5 calculations in array."
        ],
        challenge:
          "Add date stamp and average tip calculation from history using loop.",
        mistakes: [
          "Not handling empty input values.",
          "Duplicated logic instead of function extraction.",
          "Mixing string concatenation and numeric math."
        ],
        debugTips: [
          "Validate all inputs before calculations.",
          "Log history array after each insertion.",
          "Test decimals and zero values."
        ],
        realWorld: "Mirrors real utility calculators in fintech and productivity apps.",
        starter:
          "const history = [];\nfunction calculateTip(amount, quality) {\n  // implement\n}\nconsole.log('Ready');",
        quiz: {
          type: "choice",
          prompt: "Best first step before coding this project?",
          options: ["Define input/output rules", "Add animations first", "Ignore edge cases"],
          answer: "Define input/output rules"
        }
      })
    ]
  },
  {
    id: "intermediate",
    number: 2,
    label: "Intermediate",
    title: "Modern JavaScript and Runtime Thinking",
    color: "#a78bfa",
    objective: "Model data and runtime behavior with modern JS patterns and version-aware practices.",
    syllabus: [
      "Sets",
      "Maps",
      "Iterations",
      "Destructuring",
      "RegExp",
      "Errors",
      "References and Memory",
      "JS Conventions",
      "JS Versions",
      "JS 2026 Features",
      "Temporal API"
    ],
    miniProjects: [
      "Duplicate Cleaner and Tag Manager (Set/Map)",
      "Form Validator (RegExp + Errors)",
      "Event Planner Date Engine (Temporal-ready)"
    ],
    lessons: [
      lesson({
        id: "i1",
        title: "Sets, Maps, and Iteration Patterns",
        skill: "ModernJS",
        explanation:
          "Set stores unique values. Map stores key/value pairs with any key type. Iteration patterns make transforms predictable and readable.",
        visual:
          "Set = unique bucket, Map = dictionary with flexible keys, Iteration = controlled traversal strategy.",
        example:
          "const tags = new Set(['js', 'css', 'js']);\nconst points = new Map([['Ari', 90]]);\nfor (const tag of tags) console.log(tag);",
        practice: [
          "Remove duplicates from an array using Set.",
          "Store user id -> profile in a Map.",
          "Iterate map entries with for...of."
        ],
        challenge: "Build a frequency counter using Map.",
        mistakes: [
          "Using object where Map is cleaner for dynamic keys.",
          "Expecting Set to preserve custom uniqueness by deep value.",
          "Forgetting .get() returns undefined for missing keys."
        ],
        debugTips: [
          "Log size for Set/Map after each mutation.",
          "Convert to arrays for quick inspection: [...set], [...map.entries()].",
          "Use clear variable names for key/value pairs."
        ],
        realWorld: "Search filters, dedup pipelines, and cache layers use Set/Map heavily.",
        starter:
          "const values = ['a', 'b', 'a', 'c'];\nconst unique = new Set(values);\nconsole.log([...unique]);",
        quiz: {
          type: "choice",
          prompt: "Which structure enforces uniqueness by default?",
          options: ["Set", "Map", "Array"],
          answer: "Set"
        }
      }),
      lesson({
        id: "i2",
        title: "Destructuring and Data Shaping",
        skill: "Data",
        explanation:
          "Destructuring extracts values concisely from arrays and objects. It reduces boilerplate and clarifies intent.",
        visual:
          "Pattern matching style: left side describes desired shape, right side provides source object/array.",
        example:
          "const user = { name: 'Ari', stats: { xp: 120 } };\nconst { name, stats: { xp } } = user;\nconsole.log(name, xp);",
        practice: [
          "Destructure first two items from array.",
          "Rename one object property during destructuring.",
          "Use default value for missing field."
        ],
        challenge: "Create function parameter destructuring for config object with defaults.",
        mistakes: [
          "Trying to destructure undefined values.",
          "Forgetting parentheses around assignment destructuring in some contexts.",
          "Over-destructuring and hurting readability."
        ],
        debugTips: [
          "Check source object shape first with console.log.",
          "Use default = fallback for optional fields.",
          "Prefer one level of destructuring in beginner teams."
        ],
        realWorld: "API response parsing and component props handling rely on destructuring.",
        starter:
          "const config = { theme: 'dark', compact: true };\nconst { theme, compact } = config;\nconsole.log(theme, compact);",
        quiz: {
          type: "short",
          prompt: "Operator commonly paired with destructuring for object copy?",
          accepted: ["...", "spread", "spread operator"]
        }
      }),
      lesson({
        id: "i3",
        title: "RegExp and Input Validation",
        skill: "ModernJS",
        explanation:
          "Regular expressions are pattern matchers for text. Use them for validation and parsing, but keep them readable and tested.",
        visual:
          "Pattern pipeline: raw input -> regex test -> pass/fail feedback.",
        example:
          "const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nconsole.log(emailPattern.test('user@mail.com'));",
        practice: [
          "Validate username with letters and numbers only.",
          "Find all digits in a sentence.",
          "Replace multiple spaces with one."
        ],
        challenge: "Build password rule checker (length + uppercase + digit).",
        mistakes: [
          "Writing unreadable one-line regex without comments.",
          "Not escaping special characters.",
          "Assuming regex alone is enough for security."
        ],
        debugTips: [
          "Test regex against valid and invalid sample sets.",
          "Build pattern incrementally.",
          "Use anchors ^ and $ for full-string checks."
        ],
        realWorld: "Signup forms, search parsing, and content moderation all use regex checks.",
        starter:
          "const pattern = /\\d+/g;\nconst text = 'Order 12 costs 55';\nconsole.log(text.match(pattern));",
        quiz: {
          type: "choice",
          prompt: "Which method checks if regex matches at least once?",
          options: ["test()", "matchAllOnly()", "containsRegex()"],
          answer: "test()"
        }
      }),
      lesson({
        id: "i4",
        title: "Errors, References, and Memory",
        skill: "Debugging",
        explanation:
          "Errors communicate failure states. Objects/arrays are reference types, so mutation can affect shared state. Understand heap references to avoid hidden bugs.",
        visual:
          "Reference graph: two variables can point to same object; mutation through one affects both.",
        example:
          "const a = { score: 1 };\nconst b = a;\nb.score = 9;\nconsole.log(a.score); // 9",
        practice: [
          "Wrap risky code in try/catch.",
          "Throw custom Error with clear message.",
          "Clone object and verify original stays unchanged."
        ],
        challenge: "Refactor mutating function into immutable update function.",
        mistakes: [
          "Swallowing errors without logging context.",
          "Mutating nested objects unintentionally.",
          "Using broad catch blocks and ignoring error type."
        ],
        debugTips: [
          "Log error.name and error.message.",
          "Use structured cloning for deep copy when needed.",
          "Write tiny reproduction cases for mutation bugs."
        ],
        realWorld: "State bugs in dashboards often come from accidental reference mutation.",
        starter:
          "function safeParse(json) {\n  try {\n    return JSON.parse(json);\n  } catch (error) {\n    return { error: error.message };\n  }\n}\nconsole.log(safeParse('{\"ok\":true}'));",
        quiz: {
          type: "choice",
          prompt: "Objects are assigned by:",
          options: ["Reference", "Deep value copy", "Pointer arithmetic"],
          answer: "Reference"
        }
      }),
      lesson({
        id: "i5",
        title: "Conventions, Versions, and ES2026 Direction",
        skill: "ModernJS",
        explanation:
          "Conventions improve team velocity. Know what is in current ECMAScript editions and what is emerging. Write forward-compatible code and gate new features responsibly.",
        visual:
          "Version strategy: language spec -> engine support -> transpilation/polyfill -> production rollout.",
        example:
          "const users = [{ id: 1, name: 'Ari' }];\nconst findUserById = (list, id) => list.find((u) => u.id === id);",
        practice: [
          "Rename unclear variables to intent-based names.",
          "Replace var with const/let.",
          "List one feature requiring compatibility checks."
        ],
        challenge: "Create a compatibility note for one modern feature before using it.",
        mistakes: [
          "Assuming all browsers support newest features equally.",
          "Mixing naming styles in same module.",
          "Using unstable proposals in production without fallback."
        ],
        debugTips: [
          "Track runtime support before shipping new syntax.",
          "Use linters/formatters to enforce conventions.",
          "Document chosen baseline (for example: evergreen browsers)."
        ],
        realWorld: "Large teams avoid regressions by strict conventions and explicit support policies.",
        starter:
          "// ES2026 direction discussion points:\n// - iterator helper style workflows\n// - improved set operations\n// - time APIs via Temporal\nconsole.log('Review support matrix before shipping.');",
        quiz: {
          type: "short",
          prompt: "Preferred declaration by default in modern JS?",
          accepted: ["const"]
        }
      }),
      lesson({
        id: "i6",
        title: "Temporal API Fundamentals",
        skill: "Data",
        explanation:
          "Temporal is a modern date/time API design that separates absolute time, calendar date, and timezone concerns more safely than legacy Date patterns.",
        visual:
          "Time model: Instant (absolute) vs PlainDate (calendar) vs ZonedDateTime (timezone-aware).",
        example:
          "// Pseudo-style examples (when Temporal is available):\n// Temporal.Now.instant();\n// Temporal.PlainDate.from('2026-02-25');\nconsole.log('Use Temporal polyfill or runtime support checks.');",
        practice: [
          "Explain when to use date-only vs instant data.",
          "Design event model fields: startInstant + timezone.",
          "Compare two dates without timezone confusion."
        ],
        challenge: "Refactor a Date-based deadline model into clearer Temporal-style fields.",
        mistakes: [
          "Mixing locale formatting with storage values.",
          "Ignoring timezone in scheduling apps.",
          "Treating date-only values as instants."
        ],
        debugTips: [
          "Store canonical values, format only at UI layer.",
          "Test with users in multiple timezones.",
          "Keep calendar and clock concerns separate."
        ],
        realWorld: "Booking systems and global reminders need robust time modeling.",
        starter:
          "const eventModel = {\n  title: 'Sprint Review',\n  date: '2026-09-20',\n  timezone: 'Asia/Kolkata'\n};\nconsole.log(eventModel);",
        quiz: {
          type: "choice",
          prompt: "Temporal primarily improves:",
          options: ["Date/time reliability", "DOM rendering speed", "CSS layout"],
          answer: "Date/time reliability"
        }
      }),
      project({
        id: "ip1",
        title: "Level Project: Data Quality Toolkit",
        skill: "ModernJS",
        explanation:
          "Build an input-cleaning and validation tool using Set, Map, destructuring, regex, error handling, and memory-safe updates.",
        visual:
          "Pipeline: import data -> normalize -> validate -> report errors -> export clean data.",
        example:
          "function normalizeTags(tags) {\n  return [...new Set(tags.map((t) => t.trim().toLowerCase()))];\n}",
        practice: [
          "Deduplicate incoming tags.",
          "Validate email field with regex.",
          "Collect invalid rows with explicit error reasons."
        ],
        challenge: "Add support for configurable rule sets and safe defaults.",
        mistakes: [
          "Mutating original dataset during cleanup.",
          "Not preserving original error context.",
          "No fallback for malformed rows."
        ],
        debugTips: [
          "Process one row at a time during debugging.",
          "Add summary counts for valid vs invalid records.",
          "Snapshot before and after transformations."
        ],
        realWorld: "Real data ingestion flows in analytics and CRM systems follow this pattern.",
        starter:
          "const rows = [\n  { email: 'A@x.com ', tags: [' JS', 'js'] },\n  { email: 'bad-email', tags: ['css'] }\n];\nconsole.log(rows);",
        quiz: {
          type: "choice",
          prompt: "Most reliable first step in a data pipeline?",
          options: ["Normalize input", "Render final UI first", "Skip error handling"],
          answer: "Normalize input"
        }
      })
    ]
  },
  {
    id: "advanced",
    number: 3,
    label: "Advanced",
    title: "DOM Engineering and Interactive Systems",
    color: "#f43f5e",
    objective: "Build robust interactive UIs with event-driven architecture and production debugging discipline.",
    syllabus: [
      "HTML DOM",
      "Events",
      "DOM Manipulation",
      "Interactive UI Logic",
      "Debugging Deep Dive",
      "Mini Projects",
      "Capstone Project"
    ],
    miniProjects: [
      "Task Board with Filters and Persistence",
      "Timed Quiz Engine with Scoreboard",
      "UI State Inspector Debug Panel"
    ],
    lessons: [
      lesson({
        id: "a1",
        title: "DOM Fundamentals and Query Strategy",
        skill: "DOM",
        explanation:
          "The DOM is a tree representation of HTML. Querying nodes efficiently and predictably is the base for all UI interaction.",
        visual:
          "DOM tree model: document -> sections -> cards -> controls.",
        example:
          "const titleEl = document.querySelector('#title');\nif (titleEl) titleEl.textContent = 'Updated';",
        practice: [
          "Select one id and one class element.",
          "Read and update textContent.",
          "Toggle a class conditionally."
        ],
        challenge: "Create a function that safely updates any selector with fallback checks.",
        mistakes: [
          "Running queries before DOM is ready.",
          "Repeatedly querying same node inside loops.",
          "Updating innerHTML when textContent is safer."
        ],
        debugTips: [
          "Cache repeated selectors.",
          "Use optional checks before mutation.",
          "Inspect nodes in Elements panel while stepping code."
        ],
        realWorld: "Dashboard widgets and notification systems constantly query and update DOM nodes.",
        starter:
          "const statusEl = document.querySelector('#status');\nif (statusEl) statusEl.textContent = 'Ready';",
        quiz: {
          type: "choice",
          prompt: "Best selector for id='score'?",
          options: ["document.querySelector('#score')", "document.get('score')", "window.select('#score')"],
          answer: "document.querySelector('#score')"
        }
      }),
      lesson({
        id: "a2",
        title: "Events and Event-Driven UI",
        skill: "DOM",
        explanation:
          "Events are signals from user or browser actions. Event listeners connect user intent to logic. Event delegation scales dynamic lists efficiently.",
        visual:
          "Event flow: capture -> target -> bubble.",
        example:
          "document.querySelector('#saveBtn')?.addEventListener('click', () => {\n  console.log('Saved');\n});",
        practice: [
          "Attach click handler to button.",
          "Read event.target value from input event.",
          "Use delegation on parent list."
        ],
        challenge: "Build keyboard shortcut handler for Ctrl+Enter submit.",
        mistakes: [
          "Adding duplicate listeners accidentally.",
          "Not removing listeners when component is destroyed.",
          "Handling events on each child instead of delegation."
        ],
        debugTips: [
          "Log event.type and event.target.",
          "Use breakpoints in event callback.",
          "Check bubbling path with DevTools."
        ],
        realWorld: "Chats, dashboards, forms, and games rely on precise event handling.",
        starter:
          "const btn = document.querySelector('#btn');\nbtn?.addEventListener('click', () => console.log('clicked'));",
        quiz: {
          type: "short",
          prompt: "Method used to attach event listeners?",
          accepted: ["addeventlistener", "addEventListener"]
        }
      }),
      lesson({
        id: "a3",
        title: "DOM Manipulation and State Synchronization",
        skill: "DOM",
        explanation:
          "UI bugs often come from state and DOM going out of sync. Keep one source of truth and render from state.",
        visual:
          "State -> render() -> DOM. User event -> state update -> render() again.",
        example:
          "let count = 0;\nconst out = document.querySelector('#count');\nfunction render(){ if (out) out.textContent = String(count); }\nrender();",
        practice: [
          "Store UI state in one object.",
          "Re-render after each state change.",
          "Use small render helpers for clarity."
        ],
        challenge: "Create list renderer that supports add/remove/toggle done.",
        mistakes: [
          "Mutating DOM directly in many places.",
          "Splitting state across disconnected globals.",
          "Re-rendering entire tree unnecessarily."
        ],
        debugTips: [
          "Log state snapshots before render.",
          "Name action functions clearly (addTask, toggleTask).",
          "Track re-render count in console."
        ],
        realWorld: "This pattern mirrors modern framework internals and scales better than ad-hoc DOM edits.",
        starter:
          "const state = { tasks: [] };\nfunction render() {\n  console.log(state.tasks);\n}\nrender();",
        quiz: {
          type: "choice",
          prompt: "Most stable pattern for interactive UI?",
          options: ["Single source of truth state", "Random direct DOM edits", "Global mutable strings only"],
          answer: "Single source of truth state"
        }
      }),
      lesson({
        id: "a4",
        title: "Debugging Deep Dive",
        skill: "Debugging",
        explanation:
          "Advanced debugging combines logs, breakpoints, call stacks, performance inspection, and reproducible bug reports.",
        visual:
          "Incident workflow: symptom -> minimal repro -> trace -> patch -> regression check.",
        example:
          "function risky(n) {\n  debugger;\n  return n.toUpperCase();\n}\nconsole.log(risky('ok'));",
        practice: [
          "Set breakpoint inside event callback.",
          "Inspect call stack during exception.",
          "Measure render loop with performance timestamps."
        ],
        challenge: "Fix a race condition between async fetch and stale UI render.",
        mistakes: [
          "Debugging without deterministic reproduction steps.",
          "Ignoring async timing when reading logs.",
          "Fixing symptom and leaving root cause."
        ],
        debugTips: [
          "Use request id tokens for async race tracking.",
          "Compare expected vs actual state snapshots.",
          "Keep a regression test checklist per bug."
        ],
        realWorld: "Production reliability depends on deep debugging, not quick patches.",
        starter:
          "let latestRequest = 0;\nasync function loadData() {\n  const id = ++latestRequest;\n  await new Promise((r) => setTimeout(r, 200));\n  if (id !== latestRequest) return;\n  console.log('apply result');\n}\nloadData();",
        quiz: {
          type: "choice",
          prompt: "First priority in serious bug fixing?",
          options: ["Reproduce reliably", "Rewrite everything", "Hide the error"],
          answer: "Reproduce reliably"
        }
      }),
      project({
        id: "ap1",
        title: "Mini Project: Interactive Task Board",
        skill: "DOM",
        explanation:
          "Build a task board with add/edit/delete/filter, local persistence, keyboard shortcuts, and empty-state UX.",
        visual:
          "Architecture: state store + renderers + event handlers + localStorage adapter.",
        example:
          "function saveTasks(tasks) {\n  localStorage.setItem('tasks', JSON.stringify(tasks));\n}",
        practice: [
          "Implement add + remove task actions.",
          "Render filtered views (all, active, done).",
          "Persist tasks and restore on load."
        ],
        challenge: "Add drag reorder support with stable item ids.",
        mistakes: [
          "Using array index as permanent id.",
          "Not sanitizing user input before rendering.",
          "Forgetting to persist after each state mutation."
        ],
        debugTips: [
          "Log every action payload.",
          "Validate storage parse failures gracefully.",
          "Test empty, huge, and duplicate task cases."
        ],
        realWorld: "Same patterns power kanban boards and issue trackers.",
        starter:
          "const state = { tasks: [] };\nfunction addTask(text) {\n  state.tasks.push({ id: Date.now(), text, done: false });\n}",
        quiz: {
          type: "choice",
          prompt: "Best id strategy for task items?",
          options: ["Stable unique id", "Array index forever", "Random label each render"],
          answer: "Stable unique id"
        }
      }),
      project({
        id: "ap2",
        title: "Mini Project: Timed Quiz App",
        skill: "Logic",
        explanation:
          "Build an event-driven quiz with timer, score, progress bar, and review mode.",
        visual:
          "Engine: question state -> answer event -> score update -> next question -> summary.",
        example:
          "const quizState = { current: 0, score: 0, timeLeft: 30 };",
        practice: [
          "Add next/previous navigation with boundary checks.",
          "Implement countdown timer and auto submit.",
          "Show explanation after each answer."
        ],
        challenge: "Pause/resume timer and preserve accurate remaining time.",
        mistakes: [
          "Timer drift from multiple intervals.",
          "Not preventing double-answer submissions.",
          "Losing state on refresh."
        ],
        debugTips: [
          "Store one interval id and clear consistently.",
          "Log transitions: answer -> score -> question index.",
          "Persist state snapshots for recovery."
        ],
        realWorld: "Assessment engines in edtech products use this same architecture.",
        starter:
          "const quiz = { index: 0, score: 0, answers: [] };\nconsole.log('quiz ready', quiz);",
        quiz: {
          type: "short",
          prompt: "Which function clears an interval timer?",
          accepted: ["clearinterval", "clearInterval"]
        }
      }),
      project({
        id: "capstone",
        title: "Final Capstone: Production-Ready Interactive Learning App",
        skill: "Debugging",
        explanation:
          "Build a complete app with modules, state management, DOM rendering, validation, async handling, and debugging notes.",
        visual:
          "Capstone scope: app shell -> dashboard -> modules -> persistence -> analytics cards.",
        example:
          "const appState = {\n  user: { name: 'Learner' },\n  modules: [],\n  filters: { search: '', status: 'all' }\n};",
        practice: [
          "Design state schema before coding.",
          "Implement modular utilities and render pipeline.",
          "Create bug log and test checklist."
        ],
        challenge:
          "Ship version with accessibility checks, edge-case handling, and performance baseline.",
        mistakes: [
          "No architecture plan before implementation.",
          "Large functions with mixed responsibilities.",
          "Skipping regression checks after bug fixes."
        ],
        debugTips: [
          "Write a release checklist (functionality, errors, perf, UX).",
          "Track key user paths with event logs.",
          "Perform final code walkthrough for maintainability."
        ],
        realWorld: "This mirrors real product delivery: architecture + implementation + quality gates.",
        starter:
          "const state = { lessons: [], progress: 0 };\nfunction bootstrap() {\n  console.log('Capstone booting', state);\n}\nbootstrap();",
        quiz: {
          type: "choice",
          prompt: "Capstone pass criteria should prioritize:",
          options: [
            "Functionality, maintainability, debugging quality",
            "Only visual polish",
            "Only shortest code"
          ],
          answer: "Functionality, maintainability, debugging quality"
        }
      })
    ]
  }
];

const state = {
  profile: null,
  selectedLevel: 1,
  selectedAnswers: {},
  editorDrafts: {}
};

const el = {
  backToCourses: document.getElementById("back-to-courses"),
  worldList: document.getElementById("world-list"),
  worldHeader: document.getElementById("world-header"),
  missionList: document.getElementById("mission-list"),
  xpPill: document.getElementById("xp-pill"),
  levelPill: document.getElementById("level-pill"),
  streakPill: document.getElementById("streak-pill"),
  toast: document.getElementById("toast"),

};
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function yesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function normalize(value) {
  return String(value || "").trim().toLowerCase().replace(/;$/, "");
}

function levelFromXP(totalXP) {
  return Math.floor((totalXP || 0) / XP_PER_LEVEL) + 1;
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.classList.add("show");
  setTimeout(() => el.toast.classList.remove("show"), 2200);
}

function defaultProfile() {
  return {
    totalXP: 0,
    level: 1,
    streak: 1,
    lastActiveDate: todayKey(),
    unlockedLevel: 1,
    completedLessons: [],
    theme: "dark",
    skillXP: SKILLS.reduce((acc, skill) => ({ ...acc, [skill]: 0 }), {})
  };
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : defaultProfile();
    state.profile = { ...defaultProfile(), ...parsed };
    if (!state.profile.skillXP) {
      state.profile.skillXP = defaultProfile().skillXP;
    }
    if (state.profile.lastActiveDate !== todayKey()) {
      state.profile.streak = state.profile.lastActiveDate === yesterdayKey() ? (state.profile.streak || 1) + 1 : 1;
      state.profile.lastActiveDate = todayKey();
      saveProfile();
    }
  } catch {
    state.profile = defaultProfile();
  }
}

function saveProfile() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.profile));
}

function isLevelUnlocked(levelNumber) {
  return levelNumber <= (state.profile?.unlockedLevel || 1);
}

function isCompleted(lessonId) {
  return (state.profile?.completedLessons || []).includes(lessonId);
}

function renderStats() { {
  const profile = state.profile;
  el.xpPill.textContent = `XP: ${profile.totalXP}`;
  el.levelPill.textContent = `Level: ${profile.level}`;
  const suffix = profile.streak > 1 ? "days" : "day";
  el.streakPill.textContent = `Streak: ${profile.streak} ${suffix}`;
}

function renderLevelList() {
  el.worldList.innerHTML = COURSE_LEVELS.map((level) => {
    const locked = !isLevelUnlocked(level.number);
    const completedCount = level.lessons.filter((entry) => isCompleted(entry.id)).length;
    const active = state.selectedLevel === level.number ? "active" : "";
    return `
      <button class="world-item ${active} ${locked ? "locked" : ""}" data-level="${level.number}" ${locked ? "disabled" : ""}>
        <div class="world-title-line">
          <strong>${level.label}</strong>
          <span>${locked ? "Locked" : `${completedCount}/${level.lessons.length}`}</span>
        </div>
        <div>${level.title}</div>
      </button>
    `;
  }).join("");

  document.querySelectorAll(".world-item").forEach((button) => {
    button.addEventListener("click", () => {
      const target = Number(button.dataset.level);
      if (!isLevelUnlocked(target)) return;
      state.selectedLevel = target;
      renderCourse();
    });
  });
}

function masteryPercent(skill) {
  const value = state.profile.skillXP[skill] || 0;
  return Math.min(100, Math.round((value / 400) * 100));
}

function renderMasteryMeters() {
  return SKILLS.map((skill) => {
    const pct = masteryPercent(skill);
    return `
      <div class="meter">
        <div class="meter-label">
          <span>${skill}</span><span>${pct}%</span>
        </div>
        <div class="meter-track"><div class="meter-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }).join("");
}

function renderLevelHeader(level) {
  el.worldHeader.innerHTML = `
    <h2 style="color:${level.color}">${level.label}: ${level.title}</h2>
    <p><strong>Objective:</strong> ${level.objective}</p>
    <p><strong>Syllabus Coverage:</strong> ${level.syllabus.join(", ")}</p>
    <div class="pill-row">
      ${level.miniProjects.map((item) => `<span class="mini-pill">${item}</span>`).join("")}
    </div>
    <div class="mastery-panel">
      <h3>Mastery Progression</h3>
      <p>Track growth across core skills as you clear lessons and projects.</p>
      <div class="meter-grid">${renderMasteryMeters()}</div>
    </div>
  `;
}

function quizInput(entry, completed) {
  const quiz = entry.quiz || {};
  if (quiz.type === "choice") {
    const selected = state.selectedAnswers[entry.id] || "";
    return `
      <div class="options">
        ${(quiz.options || [])
          .map(
            (option) =>
              `<button class="option-btn ${selected === option ? "selected" : ""}" data-answer="${entry.id}" data-value="${option}" ${completed ? "disabled" : ""}>${option}</button>`
          )
          .join("")}
      </div>
    `;
  }
  return `<input id="answer-${entry.id}" placeholder="Type your answer" ${completed ? "disabled" : ""} />`;
}

function entryCard(entry) {
  const completed = isCompleted(entry.id);
  const badge = entry.kind === "project" ? "Project" : "Lesson";
  const starter = state.editorDrafts[entry.id] || entry.starter || "";
  return `
    <article class="mission-card ${entry.kind === "project" ? "boss-card" : ""}">
      <div class="mission-top">
        <h4>${entry.title}</h4>
        <span>${badge} • ${entry.xp} XP</span>
      </div>
      <p class="mission-meta"><strong>Real-world usage:</strong> ${entry.realWorld}</p>
      <div class="section-grid">
        <section>
          <h5>Explanation</h5>
          <p>${entry.explanation}</p>
        </section>
        <section>
          <h5>Visual Demo</h5>
          <p>${entry.visual}</p>
        </section>
      </div>
      <h5>Code Example</h5>
      <pre class="code">${entry.example}</pre>
      <h5>Practice Exercises</h5>
      <ul class="plain-list">${entry.practice.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h5>Mini Challenge</h5>
      <p>${entry.challenge}</p>
      <h5>Common Mistakes</h5>
      <ul class="plain-list">${entry.mistakes.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h5>Debugging Tips</h5>
      <ul class="plain-list">${entry.debugTips.map((item) => `<li>${item}</li>`).join("")}</ul>
      <h5>Quick Quiz</h5>
      <p>${entry.quiz.prompt}</p>
      ${quizInput(entry, completed)}
      <div class="lab">
        <div class="lab-head">
          <h5>Code Lab</h5>
          <span>Live editor + preview</span>
        </div>
        <div class="lab-grid">
          <div>
            <textarea id="editor-${entry.id}" rows="10">${starter}</textarea>
            <div class="mission-actions">
              <button data-run="${entry.id}">Run</button>
              <button data-analyze="${entry.id}" class="secondary-btn">Analyze</button>
              <button data-reset="${entry.id}" class="ghost-btn">Reset</button>
              <button data-check="${entry.id}" ${completed ? "disabled" : ""}>${completed ? "Completed" : "Check Quiz"}</button>
            </div>
          </div>
          <div class="preview-wrap">
            <iframe id="frame-${entry.id}" title="preview-${entry.id}" class="preview-frame"></iframe>
            <pre id="preview-${entry.id}" class="preview-log">Run code to view output.</pre>
            <div id="analysis-${entry.id}" class="analysis"></div>
          </div>
        </div>
      </div>
      <div id="result-${entry.id}" class="mission-result ${completed ? "ok" : ""}">
        ${completed ? `Completed (+${entry.xp} XP already saved).` : ""}
      </div>
    </article>
  `;
}

function renderEntries(level) {
  el.missionList.innerHTML = level.lessons.map((entry) => entryCard(entry)).join("");
  attachEntryHandlers(level);
}
function renderCourse() {
  renderStats();
  renderLevelList();
  const level = COURSE_LEVELS.find((entry) => entry.number === state.selectedLevel) || COURSE_LEVELS[0];
  renderLevelHeader(level);
  renderEntries(level);
}

function sandboxSrcDoc(code) {
  return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; background: #020617; color: #e2e8f0; }
    .box { padding: 10px; border-bottom: 1px solid #1e293b; background: #0f172a; color: #67e8f9; }
    #out { margin: 0; padding: 10px; white-space: pre-wrap; min-height: 120px; }
  </style>
</head>
<body>
  <div class="box">Preview Console</div>
  <pre id="out"></pre>
  <script>
    (function () {
      const out = document.getElementById('out');
      const push = (msg) => { out.textContent += (out.textContent ? '\\n' : '') + msg; };
      const console = { log: (...args) => push(args.map(String).join(' ')) };
      try {
        ${code}
        if (!out.textContent) push('Code executed without console output.');
      } catch (error) {
        push('Error: ' + error.message);
      }
    })();
  </script>
</body>
</html>`;
}

function runCode(entryId) {
  const editor = document.getElementById(`editor-${entryId}`);
  const frame = document.getElementById(`frame-${entryId}`);
  const preview = document.getElementById(`preview-${entryId}`);
  if (!editor || !frame || !preview) return;
  const code = editor.value || "";
  state.editorDrafts[entryId] = code;
  frame.srcdoc = sandboxSrcDoc(code);
  preview.textContent = "Code executed. Check the preview console above.";
}

function analyzeCode(entryId) {
  const editor = document.getElementById(`editor-${entryId}`);
  const target = document.getElementById(`analysis-${entryId}`);
  if (!editor || !target) return;
  const code = editor.value || "";
  const notes = [];
  if (/\bvar\b/.test(code)) notes.push("Use const/let instead of var for predictable scope.");
  if (/==[^=]/.test(code)) notes.push("Prefer strict equality (===) to avoid coercion bugs.");
  if (!/try\s*{/.test(code) && /JSON\.parse|await|fetch/.test(code)) {
    notes.push("Add try/catch around risky async or parsing operations.");
  }
  if ((code.match(/console\.log/g) || []).length > 8) {
    notes.push("Reduce excessive logs once behavior is confirmed.");
  }
  if (code.split("\n").length > 25 && !/function|=>/.test(code)) {
    notes.push("Break long scripts into named functions for clarity.");
  }
  target.className = "analysis";
  if (!notes.length) {
    target.classList.add("ok");
    target.textContent = "Analysis: Good structure for this lesson. Keep naming consistent and test edge cases.";
    return;
  }
  target.textContent = `Analysis: ${notes.join(" ")}`;
}

function resetCode(level, entryId) {
  const entry = level.lessons.find((item) => item.id === entryId);
  const editor = document.getElementById(`editor-${entryId}`);
  const preview = document.getElementById(`preview-${entryId}`);
  const analysis = document.getElementById(`analysis-${entryId}`);
  if (!entry || !editor || !preview || !analysis) return;
  editor.value = entry.starter || "";
  state.editorDrafts[entryId] = editor.value;
  preview.textContent = "Editor reset.";
  analysis.textContent = "";
  analysis.className = "analysis";
}

function validateQuiz(entry) {
  if (entry.quiz.type === "choice") {
    const selected = state.selectedAnswers[entry.id];
    return normalize(selected) === normalize(entry.quiz.answer);
  }
  const raw = document.getElementById(`answer-${entry.id}`)?.value || "";
  return (entry.quiz.accepted || []).some((answer) => normalize(answer) === normalize(raw));
}

function awardCompletion(levelNumber, entry) {
  if (isCompleted(entry.id)) return { awarded: false, xp: 0 };
  state.profile.completedLessons.push(entry.id);
  state.profile.totalXP += entry.xp;
  state.profile.level = levelFromXP(state.profile.totalXP);
  state.profile.skillXP[entry.skill] = (state.profile.skillXP[entry.skill] || 0) + entry.xp;
  if (entry.boss) {
    state.profile.unlockedLevel = Math.max(state.profile.unlockedLevel, Math.min(COURSE_LEVELS.length, levelNumber + 1));
  }
  saveProfile();
  return { awarded: true, xp: entry.xp };
}

function checkEntry(level, entry) {
  const resultEl = document.getElementById(`result-${entry.id}`);
  const passed = validateQuiz(entry);
  if (!resultEl) return;
  if (!passed) {
    resultEl.className = "mission-result bad";
    resultEl.textContent = "Quiz not correct yet. Re-check explanation, mistakes, and debugging tips.";
    return;
  }
  const award = awardCompletion(level.number, entry);
  if (award.awarded) {
    resultEl.className = "mission-result ok";
    resultEl.textContent = `Great work. Quiz cleared and +${award.xp} XP awarded.`;
    showToast(`+${award.xp} XP earned`);
  } else {
    resultEl.className = "mission-result ok";
    resultEl.textContent = "Already completed earlier.";
  }
  renderCourse();
}

function attachEntryHandlers(level) {
  level.lessons.forEach((entry) => {
    if (entry.quiz.type === "choice") {
      document.querySelectorAll(`.option-btn[data-answer="${entry.id}"]`).forEach((button) => {
        button.addEventListener("click", () => {
          state.selectedAnswers[entry.id] = button.dataset.value;
          renderCourse();
        });
      });
    }
    document.querySelector(`button[data-run="${entry.id}"]`)?.addEventListener("click", () => runCode(entry.id));
    document.querySelector(`button[data-analyze="${entry.id}"]`)?.addEventListener("click", () => analyzeCode(entry.id));
    document.querySelector(`button[data-reset="${entry.id}"]`)?.addEventListener("click", () => resetCode(level, entry.id));
    document.querySelector(`button[data-check="${entry.id}"]`)?.addEventListener("click", () => checkEntry(level, entry));
  });
}

function initNavigation() {
  if (!el.backToCourses) return;
  el.backToCourses.addEventListener("click", (event) => {
    event.preventDefault();
    sessionStorage.setItem("nexusTargetView", "courses");
    window.location.href = "index.html";
  });
}

function init() {
  initNavigation();
  loadProfile();
  state.selectedLevel = Math.min(state.selectedLevel, state.profile.unlockedLevel || 1);
  renderCourse();
}

init();
