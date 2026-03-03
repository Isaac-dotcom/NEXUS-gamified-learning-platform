const COURSE_LEVELS = [
  {
    id: 1,
    stage: "Level 1",
    tier: "Foundations",
    title: "CSS Foundations",
    objective: "Understand the core language model and box fundamentals before advanced layouts.",
    standards: "Standards aligned with MDN learning paths and W3C CSS specifications.",
    topics: [
      "CSS Home", "Intro", "Syntax", "Add CSS", "Comments", "Selectors", "Colors",
      "Backgrounds", "Borders", "Margins", "Padding", "Height/Width", "Box Model", "Outline"
    ],
    lessonBody: "This level builds your mental model: what CSS is, how selectors target HTML, and how the box model controls spacing and size.",
    analogy: "Analogy: HTML is a room blueprint; CSS is paint, furniture spacing, and wall styling.",
    points: [
      "Write valid selectors and declarations confidently.",
      "Predict how margin, padding, border, and width combine.",
      "Create your first styled page with clean readable structure."
    ],
    terms: [
      { term: "Selector", def: "Pattern that targets elements." },
      { term: "Declaration", def: "property: value pair." },
      { term: "Box Model", def: "Content + padding + border + margin." }
    ],
    practice: [
      "Change heading color and body background.",
      "Add border + padding to a card.",
      "Fix spacing using margin and outline."
    ],
    challengeTask: "Build “Style Your First Page”: hero title, intro text, and CTA button with consistent spacing.",
    mistakes: [
      "Forgetting semicolons between declarations.",
      "Mixing margin and padding without intent.",
      "Using overly broad selectors like * for final UI."
    ],
    debugTips: [
      "Use DevTools box model pane to inspect spacing.",
      "Temporarily add outline: 1px solid red to inspect layout.",
      "Check selector mismatch between HTML classes and CSS."
    ],
    useCase: "Landing page hero styling and card components in product websites.",
    quiz: {
      question: "Which property creates space inside an element border?",
      options: ["margin", "padding", "outline", "display"],
      answer: 1,
      explanation: "Padding is inner space; margin is outside the border."
    },
    miniProject: {
      title: "Mini Project: Style Your First Page",
      tasks: [
        "Create page title, section card, and button.",
        "Use colors, borders, padding, margin, and outline intentionally.",
        "Keep typography readable with line-height."
      ]
    },
    html: `<section class="demo"><h1 class="hero">NEXUS Foundations</h1><p class="sub">Build your first styled page from scratch.</p><button class="btn-main">Start Learning</button></section>`,
    beforeCSS: `.hero{color:#111}.sub{color:#94a3b8}.btn-main{background:#6b7280;border:0;color:#fff}`,
    starterCSS: `.hero{font-size:2rem;color:#f8fafc}.sub{color:#cbd5e1;line-height:1.5}.btn-main{border:1px solid #60a5fa;border-radius:10px;background:linear-gradient(135deg,#2563eb,#0ea5e9);color:#fff;padding:.6rem 1rem;margin-top:.8rem}`
  },
  {
    id: 2,
    stage: "Level 2",
    tier: "Text & Basic Layout",
    title: "Text and Basic Layout Systems",
    objective: "Master readable text and classic layout behavior before modern engines.",
    standards: "Based on MDN references for text formatting and traditional CSS layout behavior.",
    topics: [
      "Text", "Fonts", "Icons", "Links", "Lists", "Tables", "Display",
      "Max-width", "Overflow", "Float", "Inline-block", "Align"
    ],
    lessonBody: "Level 2 focuses on readability and layout primitives. You will compare block vs inline flow and build simple real UI sections.",
    analogy: "Analogy: Typography is road signage. If size and spacing are wrong, users get lost.",
    points: [
      "Design strong visual hierarchy with fonts and spacing.",
      "Use display modes correctly (block, inline, inline-block).",
      "Handle overflow and max-width for cleaner responsive behavior."
    ],
    terms: [
      { term: "Inline", def: "Flows with surrounding text." },
      { term: "Block", def: "Starts on a new line and takes full width." },
      { term: "Overflow", def: "How excess content is handled." }
    ],
    practice: [
      "Style links with hover states and focus visibility.",
      "Create a list-based feature section.",
      "Build a simple table with spacing and borders."
    ],
    challengeTask: "Create a profile card layout using block and inline-block with max-width and overflow control.",
    mistakes: [
      "Using float for everything instead of modern layout tools.",
      "No max-width, causing hard-to-read long text lines.",
      "Ignoring overflow leading to clipped or broken UI."
    ],
    debugTips: [
      "Inspect computed display value in DevTools.",
      "Check text container width and line-length (45-80 chars).",
      "Use overflow:auto during debugging to reveal hidden overflow."
    ],
    useCase: "Documentation pages, blog layout, and dashboard tables.",
    quiz: {
      question: "What is the main difference between block and inline elements?",
      options: ["Inline is always centered", "Block starts on a new line", "Block ignores width", "Inline can use margin only"],
      answer: 1,
      explanation: "Block elements start new lines; inline elements flow in text."
    },
    miniProject: {
      title: "Mini Project: Blog Snippet Layout",
      tasks: [
        "Design heading, metadata row, links, and list summary.",
        "Use max-width for readability.",
        "Handle overflow for long text safely."
      ]
    },
    html: `<article class="card"><h2>Design Sprint Notes</h2><p>Readable text and spacing make content faster to scan.</p><a href="#">Read article</a></article>`,
    beforeCSS: `.card{padding:6px;color:#9ca3af}.card h2{font-size:13px}.card p{line-height:1.1}`,
    starterCSS: `.card{max-width:560px;border:1px solid #334155;border-radius:12px;padding:1rem}.card h2{margin:0 0 .5rem;font-size:1.35rem;color:#f8fafc}.card p{margin:0 0 .7rem;color:#cbd5e1;line-height:1.55}.card a{color:#60a5fa;font-weight:600}`
  },
  {
    id: 3,
    stage: "Level 3",
    tier: "Positioning & Selectors",
    title: "Positioning, Selectors, and Specificity",
    objective: "Control stacking, relationships, and selector priority with precision.",
    standards: "Follows CSS Cascade and Selectors specs from W3C and MDN.",
    topics: [
      "Position", "Offsets", "Z-index", "Combinators", "Pseudo-classes", "Pseudo-elements",
      "Attribute Selectors", "Opacity", "Inheritance", "Specificity", "!important"
    ],
    lessonBody: "This level teaches why CSS conflicts happen and how to resolve them cleanly with specificity and structural selectors.",
    analogy: "Analogy: Specificity is a priority queue. The strongest valid selector wins the style conflict.",
    points: [
      "Position elements predictably with relative/absolute/sticky.",
      "Use combinators and pseudo selectors for clean targeting.",
      "Avoid !important as default; use architecture instead."
    ],
    terms: [
      { term: "Specificity", def: "Selector weight in conflict resolution." },
      { term: "Combinator", def: "Selector relationship operator like >, +, ~." },
      { term: "::before", def: "Pseudo-element for generated content." }
    ],
    practice: [
      "Create hover/focus button variants with pseudo-classes.",
      "Style first list item via pseudo-element marker.",
      "Fix broken z-index layering in card badges."
    ],
    challengeTask: "Use specificity calculator logic to fix 5 conflicting selectors without using !important.",
    mistakes: [
      "Using !important to patch architecture issues.",
      "Absolute positioning without a relative parent.",
      "Too-specific selectors that are hard to maintain."
    ],
    debugTips: [
      "Use DevTools ‘Styles’ panel to inspect overridden rules.",
      "Check computed z-index and stacking contexts.",
      "Reduce selector depth when you see repeated overrides."
    ],
    useCase: "Navigation menus, notification badges, and interactive forms.",
    quiz: {
      question: "What should you do first before using !important?",
      options: ["Use more !important rules", "Refactor selector architecture", "Delete all classes", "Set z-index: 9999"],
      answer: 1,
      explanation: "Refactor specificity/architecture first; !important is a last resort."
    },
    miniProject: {
      title: "Mini Project: Tooltip + Badge UI",
      tasks: [
        "Build a card with absolute badge positioning.",
        "Add tooltip using pseudo-element and hover.",
        "Resolve selector conflicts without !important."
      ]
    },
    html: `<article class="product"><span class="badge">NEW</span><h3>Starter Kit</h3><p>Practice specificity and positioning.</p></article>`,
    beforeCSS: `.badge{position:absolute;top:0;right:0}.product h3{color:#ef4444}.product .badge{color:#111}`,
    starterCSS: `.product{position:relative;border:1px solid #334155;border-radius:12px;padding:1rem}.product h3{margin:0 0 .4rem;color:#f8fafc}.product p{margin:0;color:#cbd5e1}.badge{position:absolute;top:10px;right:10px;background:#ef4444;color:#fff;border-radius:999px;padding:.2rem .55rem;font-size:.72rem}`
  },
  {
    id: 4,
    stage: "Level 4",
    tier: "Responsive & Modern Layout",
    title: "Responsive Design, Flexbox, and Grid",
    objective: "Build robust responsive systems with modern layout tools.",
    standards: "Aligned with MDN Flexbox/Grid modules and W3C layout specifications.",
    topics: [
      "Units", "Box-sizing", "Media Queries", "Website Layout", "Flexbox (all)",
      "Grid (all incl. 12-column)", "@supports"
    ],
    lessonBody: "This is the core production layout level. You will build adaptive systems using Flexbox and Grid with feature fallbacks.",
    analogy: "Analogy: Flexbox arranges one row/column stream; Grid is architectural graph paper.",
    points: [
      "Choose units intentionally (rem, %, vw, vh, fr).",
      "Master all key flex properties and alignment logic.",
      "Build 12-column grid-based page sections."
    ],
    terms: [
      { term: "fr", def: "Fraction unit used in CSS Grid." },
      { term: "@supports", def: "Feature query for progressive enhancement." },
      { term: "Media Query", def: "Conditional styles by viewport/context." }
    ],
    practice: [
      "Build a nav bar with flex wrapping.",
      "Create a 12-column card dashboard using grid.",
      "Add breakpoint behavior for mobile and tablet."
    ],
    challengeTask: "Complete Flexbox playground target and build a responsive 3-to-1 column section with @supports fallback.",
    mistakes: [
      "Using fixed pixel widths everywhere.",
      "Skipping box-sizing:border-box in component systems.",
      "Adding breakpoints by device name instead of content break."
    ],
    debugTips: [
      "Use browser Flex/Grid overlays in DevTools.",
      "Simulate widths from 320px to 1440px in responsive mode.",
      "Test unsupported feature fallback with @supports blocks."
    ],
    useCase: "Responsive dashboards, ecommerce product grids, and marketing landing pages.",
    quiz: {
      question: "Which layout system is two-dimensional by design?",
      options: ["Float", "Flexbox", "Grid", "Inline-block"],
      answer: 2,
      explanation: "Grid handles rows and columns simultaneously."
    },
    miniProject: {
      title: "Mini Project: Responsive Dashboard Slice",
      tasks: [
        "Create header + sidebar + content with 12-column grid.",
        "Use flex for internal card controls.",
        "Add media query collapse behavior."
      ]
    },
    html: `<section class="grid"><article>Card 1</article><article>Card 2</article><article>Card 3</article><article>Card 4</article></section>`,
    beforeCSS: `.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}`,
    starterCSS: `*{box-sizing:border-box}.grid{display:grid;grid-template-columns:repeat(12,1fr);gap:12px}.grid article:nth-child(1){grid-column:span 6}.grid article:nth-child(2){grid-column:span 3}.grid article:nth-child(3){grid-column:span 3}.grid article:nth-child(4){grid-column:span 12}.grid article{border:1px solid #334155;border-radius:10px;padding:.9rem}@media (max-width:900px){.grid article{grid-column:span 6}}@media (max-width:520px){.grid article{grid-column:span 12}}@supports not (display:grid){.grid{display:flex;flex-wrap:wrap}.grid article{flex:1 1 220px}}`
  },
  {
    id: 5,
    stage: "Level 5",
    tier: "Styling & Effects",
    title: "Effects, Transforms, Transitions, and Animation",
    objective: "Craft polished interfaces with modern visual effects and interaction motion.",
    standards: "Uses standard CSS visual-effects modules as documented by MDN/W3C.",
    topics: [
      "Rounded Corners", "Border Images", "Gradients", "Shadows", "Text Effects", "Custom Fonts",
      "Transforms (2D/3D)", "Transitions", "Animations", "Tooltips", "Buttons", "Pagination", "Multiple Columns", "UI"
    ],
    lessonBody: "Level 5 turns plain layouts into polished UI systems with motion, depth, and clear interactive affordances.",
    analogy: "Analogy: Effects are seasoning. Enough to improve clarity and delight, not enough to overwhelm.",
    points: [
      "Create smooth transition states for key interactions.",
      "Use animation to communicate state changes, not decoration only.",
      "Build reusable button and tooltip components."
    ],
    terms: [
      { term: "Transition", def: "Animated change between two states." },
      { term: "Keyframes", def: "Named animation timeline states." },
      { term: "Transform", def: "2D/3D geometric element manipulation." }
    ],
    practice: [
      "Animate CTA hover with transform and shadow.",
      "Create tooltip component with pseudo-elements.",
      "Build pagination + button component system."
    ],
    challengeTask: "Complete animation lab: button hover, floating badge, and card reveal transitions.",
    mistakes: [
      "Animating layout-heavy properties like width/left excessively.",
      "Long easing durations that feel laggy.",
      "Using too many effects and reducing readability."
    ],
    debugTips: [
      "Prefer transform/opacity animations for better performance.",
      "Check reduced-motion preferences for accessibility.",
      "Use DevTools animation inspector to tune easing and duration."
    ],
    useCase: "SaaS UI polish, ecommerce CTAs, and onboarding interaction feedback.",
    quiz: {
      question: "Which properties are generally safest for smooth animations?",
      options: ["width and top", "margin and padding", "transform and opacity", "border-width and font-size"],
      answer: 2,
      explanation: "Transform and opacity are typically GPU-friendly and performant."
    },
    miniProject: {
      title: "Mini Project: Interactive UI Component Kit",
      tasks: [
        "Build animated button styles and tooltip.",
        "Add pagination component with active/hover states.",
        "Create a two-column feature card with subtle transitions."
      ]
    },
    html: `<section class="feature-row"><button class="action">Hover Me</button><div class="tile">Card</div></section>`,
    beforeCSS: `.action{background:#475569;color:#fff}.tile{border:1px solid #334155}`,
    starterCSS: `.feature-row{display:flex;gap:1rem;align-items:center}.action{border:0;border-radius:12px;padding:.65rem 1rem;background:linear-gradient(135deg,#2563eb,#8b5cf6);color:#fff;transition:transform .2s ease,box-shadow .2s ease}.action:hover{transform:translateY(-2px) scale(1.02);box-shadow:0 10px 22px rgba(37,99,235,.35)}.tile{border:1px solid #334155;border-radius:14px;padding:1rem;box-shadow:0 6px 18px rgba(15,23,42,.35);transition:transform .25s ease}.tile:hover{transform:rotate(-1deg) translateY(-3px)}`
  },
  {
    id: 6,
    stage: "Level 6",
    tier: "Advanced & Production CSS",
    title: "Advanced and Production-Ready CSS",
    objective: "Ship scalable, optimized, accessible CSS for real production websites.",
    standards: "Production guidance aligned with MDN best practices and W3C accessibility-minded CSS usage.",
    topics: [
      "Variables", "Math Functions", "Counters", "object-fit", "object-position", "Masking",
      "Image Styling/Filters/Shapes/Centering/Gallery/Modal/Sprites", "Forms", "Navbars", "Dropdowns", "Optimization", "Accessibility"
    ],
    lessonBody: "Final level combines maintainability, performance, and accessibility into one professional CSS workflow.",
    analogy: "Analogy: Production CSS is city planning, not room decoration. Systems must scale cleanly.",
    points: [
      "Use custom properties and math functions for design tokens.",
      "Optimize selectors, bundle size, and interaction states.",
      "Build accessible forms, navbars, and dropdown systems."
    ],
    terms: [
      { term: "Custom Property", def: "Reusable CSS variable, e.g. --space-md." },
      { term: "calc()", def: "Math function for dynamic sizing." },
      { term: "object-fit", def: "Controls replaced element fit behavior." }
    ],
    practice: [
      "Create token-based color and spacing system.",
      "Build accessible form with focus-visible styles.",
      "Construct responsive navbar with dropdown interactions."
    ],
    challengeTask: "Build production-ready responsive website capstone with accessibility and optimization checks.",
    mistakes: [
      "No consistent variables/tokens for spacing and colors.",
      "Ignoring :focus-visible and contrast checks.",
      "Large selector chains that hurt maintainability."
    ],
    debugTips: [
      "Run Lighthouse accessibility and performance audits.",
      "Use reduced-motion and high-contrast-friendly states.",
      "Audit CSS for dead code and duplicate rules."
    ],
    useCase: "Shipping enterprise-ready design systems and robust cross-device user interfaces.",
    quiz: {
      question: "Which feature improves large-scale theme consistency most directly?",
      options: ["!important rules", "CSS variables", "Inline styles", "Float layouts"],
      answer: 1,
      explanation: "CSS variables enable reusable, centralized design tokens."
    },
    miniProject: {
      title: "Mini Project: Accessible Form + Navbar",
      tasks: [
        "Use variables and math functions for spacing.",
        "Implement accessible focus states and dropdown nav.",
        "Optimize CSS structure for maintainability."
      ]
    },
    html: `<div class="portfolio"><header class="pf-header">Production Site</header><nav class="pf-nav"><a>Home</a><a>Work</a><a>Contact</a></nav><section class="pf-hero"><h1>Modern CSS at Scale</h1><p>Performance, accessibility, and maintainability.</p></section><section class="pf-grid"><article>A</article><article>B</article><article>C</article></section><footer class="pf-footer">NEXUS CSS Mastery</footer></div>`,
    beforeCSS: `.pf-grid{display:grid;grid-template-columns:repeat(3,1fr)}`,
    starterCSS: `*{box-sizing:border-box}:root{--space-sm:8px;--space-md:12px;--space-lg:16px;--radius:12px}.portfolio{max-width:980px;margin:0 auto;display:grid;gap:var(--space-md)}.pf-header,.pf-nav,.pf-hero,.pf-footer,.pf-grid article{border:1px solid #334155;border-radius:var(--radius);padding:var(--space-lg)}.pf-nav{display:flex;gap:.7rem;flex-wrap:wrap}.pf-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:var(--space-md)}.pf-grid article{min-height:120px}.pf-nav a:focus-visible{outline:2px solid #60a5fa;outline-offset:2px}@media (max-width:760px){.pf-grid{grid-template-columns:1fr 1fr}}@media (max-width:480px){.pf-grid{grid-template-columns:1fr}}`
  }
];

const defaultState = {
  currentLevel: 1,
  xp: 0,
  completed: [],
  awards: {},
  lastVisit: "",
  streak: 1,
  badges: {
    foundation: false,
    layout: false,
    selectors: false,
    flexbox: false,
    grid: false,
    animation: false,
    production: false
  }
};

const state = loadState();
let beforeMode = false;
let selectedQuizIndex = null;

const els = {
  nav: document.getElementById("module-nav"),
  title: document.getElementById("module-title"),
  objective: document.getElementById("module-objective"),
  stagePill: document.getElementById("stage-pill"),
  difficulty: document.getElementById("difficulty-pill"),
  lessonTitle: document.getElementById("lesson-title"),
  lessonContent: document.getElementById("lesson-content"),
  standards: document.getElementById("standards-note"),
  topicPills: document.getElementById("topic-pills"),
  lessonPoints: document.getElementById("lesson-points"),
  analogy: document.getElementById("analogy-box"),
  termsPanel: document.getElementById("terms-panel"),
  termsList: document.getElementById("terms-list"),
  practiceList: document.getElementById("practice-list"),
  challengeTask: document.getElementById("challenge-task"),
  mistakesList: document.getElementById("mistakes-list"),
  debugList: document.getElementById("debug-list"),
  useCase: document.getElementById("use-case"),
  editor: document.getElementById("css-editor"),
  frame: document.getElementById("preview-frame"),
  editorNote: document.getElementById("editor-mode-note"),
  xp: document.getElementById("xp-value"),
  level: document.getElementById("level-value"),
  progress: document.getElementById("module-progress"),
  streak: document.getElementById("streak-value"),
  progressFill: document.getElementById("progress-fill"),
  challengeGrid: document.getElementById("challenge-grid"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizProgress: document.getElementById("quiz-progress"),
  quizFeedback: document.getElementById("quiz-feedback"),
  miniProjectTitle: document.getElementById("mini-project-title"),
  miniProjectList: document.getElementById("mini-project-list"),
  roadmapList: document.getElementById("roadmap-list"),
  capstoneCard: document.getElementById("capstone-card"),
  capstoneOverview: document.getElementById("capstone-overview"),
  capstoneScore: document.getElementById("capstone-score"),
  certCard: document.getElementById("certification-card"),
  certFeedback: document.getElementById("certification-feedback"),
  flexArena: document.getElementById("flex-arena"),
  flexFeedback: document.getElementById("flex-feedback"),
  layoutFeedback: document.getElementById("layout-feedback"),
  spacingDemo: document.getElementById("spacing-demo"),
  spacingFeedback: document.getElementById("spacing-feedback"),
  colorWheelCanvas: document.getElementById("color-wheel-canvas"),
  colorWheelValue: document.getElementById("color-wheel-value"),
  colorWheelHex: document.getElementById("color-wheel-hex"),
  colorWheelPreview: document.getElementById("color-wheel-preview")
};

function loadState() {
  try {
    const raw = localStorage.getItem("nexus_css_mastery_v2");
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return {
      ...defaultState,
      ...parsed,
      badges: { ...defaultState.badges, ...(parsed.badges || {}) },
      awards: { ...(parsed.awards || {}) }
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem("nexus_css_mastery_v2", JSON.stringify(state));
}

function currentLevelData() {
  return COURSE_LEVELS.find((l) => l.id === state.currentLevel) || COURSE_LEVELS[0];
}

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function updateStreak() {
  const today = getTodayKey();
  if (!state.lastVisit) {
    state.lastVisit = today;
    state.streak = 1;
    saveState();
    return;
  }
  if (state.lastVisit === today) return;

  const prev = new Date(state.lastVisit);
  const cur = new Date(today);
  const diff = Math.floor((cur - prev) / 86400000);
  state.streak = diff === 1 ? state.streak + 1 : 1;
  state.lastVisit = today;
  saveState();
}

function addXP(amount, key) {
  if (key && state.awards[key]) return;
  if (key) state.awards[key] = true;
  state.xp += amount;
  saveState();
  updateProgress();
}

function updateProgress() {
  const learnerLevel = Math.floor(state.xp / 120) + 1;
  els.xp.textContent = String(state.xp);
  els.level.textContent = String(learnerLevel);
  els.progress.textContent = `${state.currentLevel} / ${COURSE_LEVELS.length}`;
  els.streak.textContent = `${state.streak} day${state.streak === 1 ? "" : "s"}`;
  els.progressFill.style.width = `${Math.round((state.currentLevel / COURSE_LEVELS.length) * 100)}%`;
}

function updateBadges() {
  state.badges.foundation = state.completed.includes(1);
  state.badges.layout = state.completed.includes(2);
  state.badges.selectors = state.completed.includes(3);
  state.badges.flexbox = state.completed.includes(4);
  state.badges.grid = state.completed.includes(4);
  state.badges.animation = state.completed.includes(5);
  state.badges.production = state.completed.includes(6);

  document.querySelectorAll(".badge").forEach((badge) => {
    const unlocked = !!state.badges[badge.dataset.badge];
    badge.classList.toggle("unlocked", unlocked);
    badge.classList.toggle("locked", !unlocked);
  });
}

function renderNav() {
  els.nav.innerHTML = COURSE_LEVELS.map((level) => {
    const active = level.id === state.currentLevel ? "active" : "";
    const done = state.completed.includes(level.id) ? " (done)" : "";
    return `<button class="module-btn ${active}" data-level="${level.id}">${level.stage}: ${level.title}${done}</button>`;
  }).join("");

  document.querySelectorAll(".module-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currentLevel = Number(btn.dataset.level);
      beforeMode = false;
      selectedQuizIndex = null;
      renderLevel();
      saveState();
    });
  });
}

function renderTerms(level) {
  if (!level.terms?.length) {
    els.termsPanel.classList.add("hidden");
    els.termsList.innerHTML = "";
    return;
  }
  els.termsPanel.classList.remove("hidden");
  els.termsList.innerHTML = level.terms.map((t) => `<span class="term-chip"><b>${t.term}:</b> ${t.def}</span>`).join("");
}

function renderQuiz(level) {
  selectedQuizIndex = null;
  els.quizQuestion.textContent = level.quiz.question;
  els.quizProgress.textContent = `${state.currentLevel} / ${COURSE_LEVELS.length}`;
  els.quizFeedback.textContent = "";
  els.quizFeedback.className = "feedback";
  els.quizOptions.innerHTML = level.quiz.options.map((opt, idx) => `<button class="quiz-option" data-opt="${idx}">${opt}</button>`).join("");
  document.querySelectorAll(".quiz-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".quiz-option").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedQuizIndex = Number(btn.dataset.opt);
    });
  });
}

function renderMiniProject(level) {
  els.miniProjectTitle.textContent = level.miniProject.title;
  els.miniProjectList.innerHTML = level.miniProject.tasks.map((t) => `<li>${t}</li>`).join("");
}

function renderRoadmap() {
  els.roadmapList.innerHTML = COURSE_LEVELS.map((level) => {
    const done = state.completed.includes(level.id);
    return `<div class="roadmap-step ${done ? "done" : ""}">${done ? "✓" : "•"} ${level.stage}: ${level.title}</div>`;
  }).join("");
}

function renderLevel() {
  const level = currentLevelData();
  renderNav();
  els.title.textContent = level.title;
  els.objective.textContent = level.objective;
  els.stagePill.textContent = level.stage;
  els.difficulty.textContent = level.tier;
  els.lessonTitle.textContent = `${level.stage} Breakdown`;
  els.lessonContent.textContent = level.lessonBody;
  els.standards.textContent = level.standards;
  els.topicPills.innerHTML = level.topics.map((t) => `<span class="topic-pill">${t}</span>`).join("");
  els.lessonPoints.innerHTML = level.points.map((p) => `<li>${p}</li>`).join("");
  els.analogy.textContent = level.analogy;
  renderTerms(level);
  els.practiceList.innerHTML = level.practice.map((p) => `<li>${p}</li>`).join("");
  els.challengeTask.textContent = level.challengeTask;
  els.mistakesList.innerHTML = level.mistakes.map((m) => `<li>${m}</li>`).join("");
  els.debugList.innerHTML = level.debugTips.map((d) => `<li>${d}</li>`).join("");
  els.useCase.textContent = level.useCase;
  els.editorNote.textContent = "Live demo: edit CSS, run preview, compare before/after, then solve quiz + challenges.";
  els.editor.readOnly = false;
  els.editor.value = level.starterCSS.trim();
  renderQuiz(level);
  renderMiniProject(level);
  renderRoadmap();

  const onFinalLevel = state.currentLevel === COURSE_LEVELS.length;
  els.challengeGrid.classList.toggle("hidden", onFinalLevel);
  els.capstoneCard.classList.toggle("hidden", !onFinalLevel);
  els.certCard.classList.toggle("hidden", !onFinalLevel);
  els.capstoneOverview.textContent = onFinalLevel
    ? "Production Capstone: build a full responsive website with tokens, navigation, forms, image handling, and accessibility checks."
    : "Capstone unlocks at Level 6.";
  els.capstoneScore.textContent = "";
  els.certFeedback.textContent = "";
  els.certFeedback.className = "feedback";

  runPreview();
  updateProgress();
  updateBadges();
}

function runPreview() {
  const level = currentLevelData();
  const css = beforeMode ? level.beforeCSS : els.editor.value;
  const doc = els.frame.contentDocument || els.frame.contentWindow.document;
  doc.open();
  doc.write(`<!DOCTYPE html><html><head><style>body{font-family:Inter,sans-serif;padding:1rem;color:#0f172a;background:#fff}a{text-decoration:none}${css}</style></head><body>${level.html}</body></html>`);
  doc.close();
}

function markCompleted(levelId) {
  if (state.completed.includes(levelId)) return;
  state.completed.push(levelId);
  addXP(55, `level-clear-${levelId}`);
  updateBadges();
  saveState();
}

function showFeedback(message, ok, target) {
  target.className = `feedback ${ok ? "ok" : "bad"}`;
  target.textContent = message;
}

function evaluateCapstone(css) {
  let score = 100;
  const notes = [];
  if (!/(display:\s*flex|display:\s*grid)/.test(css)) { score -= 16; notes.push("Use flex/grid structure."); }
  if (!/@media\s*\(/.test(css)) { score -= 16; notes.push("Add responsive media queries."); }
  if (!/--[a-z0-9-]+\s*:/.test(css)) { score -= 10; notes.push("Define CSS variables/tokens."); }
  if (!/(focus-visible|:focus)/.test(css)) { score -= 10; notes.push("Add focus styles for accessibility."); }
  if (!/(object-fit|max-width|min-width|width:\s*100%)/.test(css)) { score -= 8; notes.push("Improve responsive image/sizing strategy."); }
  if ((css.match(/!important/g) || []).length > 2) { score -= 12; notes.push("Reduce !important usage."); }
  if (!/(transition|animation)/.test(css)) { score -= 6; notes.push("Add purposeful interaction polish."); }
  return { score: Math.max(0, score), notes };
}

function setupFlexChallenge() {
  const justify = document.getElementById("justify-select");
  const align = document.getElementById("align-select");
  justify.addEventListener("change", () => { els.flexArena.style.justifyContent = justify.value; });
  align.addEventListener("change", () => { els.flexArena.style.alignItems = align.value; });
  document.getElementById("check-flex").addEventListener("click", () => {
    const ok = justify.value === "center" && align.value === "flex-end";
    if (ok) {
      showFeedback("Flexbox challenge solved.", true, els.flexFeedback);
      addXP(20, `flex-${state.currentLevel}`);
    } else {
      showFeedback("Target: justify-content center + align-items flex-end.", false, els.flexFeedback);
    }
  });
}

function setupDragPuzzle() {
  const source = document.getElementById("drag-source");
  const drop = document.getElementById("drop-zone");
  const expected = ["header", "nav", "main", "footer"];
  source.querySelectorAll(".drag-chip").forEach((chip) => chip.addEventListener("dragstart", (e) => e.dataTransfer.setData("text/plain", chip.dataset.name)));
  [source, drop].forEach((zone) => {
    zone.addEventListener("dragover", (e) => e.preventDefault());
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      const key = e.dataTransfer.getData("text/plain");
      const chip = document.querySelector(`.drag-chip[data-name="${key}"]`);
      if (chip) zone.appendChild(chip);
    });
  });
  document.getElementById("check-layout").addEventListener("click", () => {
    const got = [...drop.querySelectorAll(".drag-chip")].map((c) => c.dataset.name);
    if (JSON.stringify(got) === JSON.stringify(expected)) {
      showFeedback("Layout puzzle solved.", true, els.layoutFeedback);
      addXP(20, `layout-${state.currentLevel}`);
    } else {
      showFeedback("Correct order: header, nav, main, footer.", false, els.layoutFeedback);
    }
  });
}

function setupSpacingLab() {
  const gapSlider = document.getElementById("gap-slider");
  const padSlider = document.getElementById("pad-slider");
  const gapVal = document.getElementById("gap-val");
  const padVal = document.getElementById("pad-val");
  const paint = () => {
    gapVal.textContent = gapSlider.value;
    padVal.textContent = padSlider.value;
    els.spacingDemo.style.gap = `${gapSlider.value}px`;
    els.spacingDemo.style.padding = `${padSlider.value}px`;
  };
  gapSlider.addEventListener("input", paint);
  padSlider.addEventListener("input", paint);
  paint();
  document.getElementById("check-spacing").addEventListener("click", () => {
    const ok = Number(gapSlider.value) === 20 && Number(padSlider.value) === 16;
    if (ok) {
      showFeedback("Spacing lab passed.", true, els.spacingFeedback);
      addXP(20, `spacing-${state.currentLevel}`);
    } else {
      showFeedback("Set gap:20px and padding:16px.", false, els.spacingFeedback);
    }
  });
}

function setupColorWheel() {
  if (!els.colorWheelCanvas || !els.colorWheelHex || !els.colorWheelValue || !els.colorWheelPreview) return;

  let hue = 0;
  let sat = 0;
  let val = 1;
  let dragging = false;

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const toHex = (n) => n.toString(16).padStart(2, "0");

  function hsvToRgb(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r1 = 0, g1 = 0, b1 = 0;
    if (h < 60) [r1, g1, b1] = [c, x, 0];
    else if (h < 120) [r1, g1, b1] = [x, c, 0];
    else if (h < 180) [r1, g1, b1] = [0, c, x];
    else if (h < 240) [r1, g1, b1] = [0, x, c];
    else if (h < 300) [r1, g1, b1] = [x, 0, c];
    else [r1, g1, b1] = [c, 0, x];
    return {
      r: Math.round((r1 + m) * 255),
      g: Math.round((g1 + m) * 255),
      b: Math.round((b1 + m) * 255)
    };
  }

  function syncUI() {
    const { r, g, b } = hsvToRgb(hue, sat, val);
    const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    els.colorWheelHex.textContent = hex;
    els.colorWheelPreview.style.background = hex;
  }

  function pickFromClientPoint(clientX, clientY) {
    const rect = els.colorWheelCanvas.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const radius = rect.width / 2;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const clampedDist = Math.min(dist, radius);
    const angle = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
    hue = angle;
    sat = clamp(clampedDist / radius, 0, 1);

    const px = ((dx / (dist || 1)) * clampedDist + radius) / (radius * 2) * 100;
    const py = ((dy / (dist || 1)) * clampedDist + radius) / (radius * 2) * 100;
    els.colorWheelCanvas.style.setProperty("--picker-x", `${px}%`);
    els.colorWheelCanvas.style.setProperty("--picker-y", `${py}%`);
    syncUI();
  }

  els.colorWheelCanvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    els.colorWheelCanvas.setPointerCapture(e.pointerId);
    pickFromClientPoint(e.clientX, e.clientY);
  });

  els.colorWheelCanvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    pickFromClientPoint(e.clientX, e.clientY);
  });

  els.colorWheelCanvas.addEventListener("pointerup", () => {
    dragging = false;
  });

  els.colorWheelCanvas.addEventListener("pointercancel", () => {
    dragging = false;
  });

  els.colorWheelValue.addEventListener("input", () => {
    val = clamp(Number(els.colorWheelValue.value) / 100, 0, 1);
    syncUI();
  });

  syncUI();
}

function setupControls() {
  document.getElementById("run-css").addEventListener("click", runPreview);
  document.getElementById("reset-css").addEventListener("click", () => {
    els.editor.value = currentLevelData().starterCSS.trim();
    beforeMode = false;
    runPreview();
  });
  document.getElementById("before-after").addEventListener("click", () => {
    beforeMode = !beforeMode;
    runPreview();
  });

  document.getElementById("check-quiz").addEventListener("click", () => {
    const level = currentLevelData();
    if (selectedQuizIndex === null) {
      showFeedback("Select an answer first.", false, els.quizFeedback);
      return;
    }
    const correct = selectedQuizIndex === level.quiz.answer;
    if (correct) {
      showFeedback(`Correct. ${level.quiz.explanation}`, true, els.quizFeedback);
      addXP(30, `quiz-${level.id}`);
      markCompleted(level.id);
    } else {
      showFeedback(`Not yet. ${level.quiz.explanation}`, false, els.quizFeedback);
    }
  });

  document.getElementById("next-module").addEventListener("click", () => {
    markCompleted(state.currentLevel);
    if (state.currentLevel < COURSE_LEVELS.length) {
      state.currentLevel += 1;
      beforeMode = false;
      renderLevel();
      saveState();
    }
  });

  document.getElementById("prev-module").addEventListener("click", () => {
    if (state.currentLevel > 1) {
      state.currentLevel -= 1;
      beforeMode = false;
      renderLevel();
      saveState();
    }
  });

  document.getElementById("score-capstone").addEventListener("click", () => {
    if (state.currentLevel !== COURSE_LEVELS.length) {
      showFeedback("Capstone unlocks at Level 6.", false, els.capstoneScore);
      return;
    }
    const { score, notes } = evaluateCapstone(els.editor.value);
    if (score >= 85) {
      showFeedback(`Capstone score ${score}/100. Production ready.`, true, els.capstoneScore);
      addXP(220, "capstone-pass");
      markCompleted(state.currentLevel);
    } else {
      showFeedback(`Capstone score ${score}/100. ${notes[0] || "Refine structure and accessibility."}`, false, els.capstoneScore);
    }
  });

  document.getElementById("run-certification").addEventListener("click", () => {
    const allDone = COURSE_LEVELS.every((l) => state.completed.includes(l.id));
    const capstonePassed = !!state.awards["capstone-pass"];
    if (allDone && capstonePassed) {
      showFeedback("Certification unlocked: NEXUS CSS Master.", true, els.certFeedback);
      addXP(300, "certification");
    } else {
      showFeedback("Certification locked. Complete all levels and pass capstone with 85+.", false, els.certFeedback);
    }
  });
}

function init() {
  updateStreak();
  setupColorWheel();
  setupControls();
  setupFlexChallenge();
  setupDragPuzzle();
  setupSpacingLab();
  renderLevel();
}

document.addEventListener("DOMContentLoaded", init);
