/**
 * Global Course Repository
 */

const NEXUS_COURSES = [
    {
        id: 'flow_controller',
        title: 'Flow Controller',
        description: 'Feel how execution works by arranging mission commands and running them step by step. Learn strict top-to-bottom flow with clear cause and effect.',
        icon: 'route',
        color: '#3b82f6',
        xp: 300,
        level: 'Absolute Beginner',
        tag: 'Programming Foundations',
        href: 'flow-controller.html',
        beginnerRecommended: true,
        isNew: true
    },
    {
        id: 'system_decomposer',
        title: 'System Decomposer',
        description: 'A 5-mission thinking game to break complex problems into micro-steps, dependencies, and clean logical chunks.',
        icon: 'brain-circuit',
        color: '#14b8a6',
        xp: 500,
        level: 'Thinking Training',
        tag: 'Problem Solving',
        href: 'system-decomposer.html',
        beginnerRecommended: true,
        isNew: true
    },
    {
        id: 'html_mastery',
        title: 'HTML Mastery',
        description: 'Master the building blocks of the web. Learn semantic HTML, structure, and accessibility in this gamified mission.',
        icon: 'layout',
        color: '#6366f1',
        xp: 1500,
        level: 'Beginner',
        tag: 'Web Development',
        href: 'html-course.html'
    },
    {
        id: 'css_wizardry',
        title: 'CSS Wizardry',
        description: 'Build strong layout intuition with an interactive CSS workshop: box model, Flexbox, responsive design, and capstone.',
        icon: 'palette',
        color: '#ec4899',
        xp: 1800,
        level: 'Beginner to Intermediate',
        tag: 'Design',
        href: 'css-course.html',
        isNew: true
    },
    {
        id: 'code_quest',
        title: 'Code Quest: Logic Wizard',
        description: 'A full 6-world beginner coding adventure: variables, operators, conditionals, loops, and functions with XP missions.',
        icon: 'swords',
        color: '#22d3ee',
        xp: 2000,
        level: 'Absolute Beginner',
        tag: 'Programming Foundations',
        href: 'code-quest.html',
        isNew: true
    },
    {
        id: 'js_nexus',
        title: 'JavaScript Nexus: Full Mastery',
        description: 'Complete JavaScript path from absolute beginner to advanced DOM engineering, projects, debugging, and capstone delivery.',
        icon: 'terminal',
        color: '#10b981',
        xp: 6000,
        level: 'Beginner to Advanced',
        tag: 'JavaScript',
        href: 'js-nexus.html',
        isLocked: false,
        isNew: true
    }
];
