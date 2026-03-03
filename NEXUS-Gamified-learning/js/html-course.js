/**
 * HTML Mastery Course - Script
 * Handles course logic, state management, and interactive components.
 */

const SoundFX = (() => {
    let ctx = null;
    function getCtx() {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        return ctx;
    }
    function tone(freq, type, start, dur, gainVal, destination) {
        const ac = getCtx();
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ac.currentTime + start);
        g.gain.setValueAtTime(gainVal, ac.currentTime + start);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
        osc.connect(g);
        g.connect(destination || ac.destination);
        osc.start(ac.currentTime + start);
        osc.stop(ac.currentTime + start + dur + 0.05);
    }
    return {
        xpGain() { try { tone(880, 'sine', 0, 0.08, 0.18); tone(1320, 'sine', 0.06, 0.07, 0.12); } catch (e) { } },
        levelUp() { try { [523, 659, 784, 1047].forEach((f, i) => tone(f, 'sine', i * 0.1, 0.25, 0.2)); tone(1047, 'square', 0.42, 0.35, 0.08); } catch (e) { } },
        badgeUnlock() { try { tone(698, 'sine', 0, 0.15, 0.18); tone(880, 'sine', 0.1, 0.15, 0.15); tone(1175, 'sine', 0.2, 0.2, 0.12); } catch (e) { } },
        completion() { try { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 'sine', i * 0.08, 0.3, 0.22)); } catch (e) { } }
    };
})();

const RARITY = {
    common: { label: 'Common', color: '#94a3b8', glow: '0 0 12px rgba(148,163,184,0.4)', bg: 'rgba(148,163,184,0.08)' },
    rare: { label: 'Rare', color: '#60a5fa', glow: '0 0 16px rgba(96,165,250,0.5)', bg: 'rgba(96,165,250,0.1)' },
    epic: { label: 'Epic', color: '#a855f7', glow: '0 0 20px rgba(168,85,247,0.55)', bg: 'rgba(168,85,247,0.1)' },
    legendary: { label: 'Legendary', color: '#f59e0b', glow: '0 0 24px rgba(245,158,11,0.7)', bg: 'rgba(245,158,11,0.1)' },
};

function isHtmlCoursePage() {
    return !!(
        document.getElementById('welcome-screen') &&
        document.getElementById('lesson-view') &&
        document.getElementById('level-accordion')
    );
}

const ACHIEVEMENTS = [
    { id: 'first_login', name: 'Pioneer', icon: '👑', rarity: 'legendary', desc: 'The very first seeker of Nexus' },
    { id: 'first_lesson', name: 'First Spark', icon: '✨', rarity: 'common', desc: 'Completed your first lesson' },
    { id: 'xp_100', name: 'XP Rookie', icon: '🟢', rarity: 'common', desc: 'Earned 100 XP' },
    { id: 'xp_500', name: 'XP Seeker', icon: '💠', rarity: 'rare', desc: 'Earned 500 XP' },
    { id: 'lessons_5', name: 'Momentum', icon: '⚡', rarity: 'rare', desc: 'Completed 5 lessons' },
    { id: 'lessons_10', name: 'Dedicated', icon: '📚', rarity: 'epic', desc: 'Completed 10 lessons' },
];

function showLevelUpModal(newLevel) {
    document.getElementById('lvlup-modal')?.remove();
    const overlay = document.createElement('div');
    overlay.id = 'lvlup-modal';
    overlay.innerHTML = `
        <div class="lvlup-backdrop"></div>
        <div class="lvlup-box">
            <div class="lvlup-stars">${Array.from({ length: 12 }).map(() => '<span class="lvlup-star">★</span>').join('')}</div>
            <div class="lvlup-badge-ring"><span class="lvlup-number">${newLevel}</span></div>
            <h2 class="lvlup-title">Level Up!</h2>
            <p class="lvlup-sub">You are now <b>Level ${newLevel}</b> — keep it up!</p>
            <button class="lvlup-close" onclick="document.getElementById('lvlup-modal').remove()">Continue <i data-lucide="arrow-right" style="width:15px;height:15px;"></i></button>
        </div>
    `;
    document.body.appendChild(overlay);
    if (typeof lucide !== 'undefined') lucide.createIcons();
    setTimeout(() => overlay.remove(), 5000);
}

function showBadgeToast(achId) {
    const ach = ACHIEVEMENTS.find(a => a.id === achId);
    if (!ach) return;
    const r = RARITY[ach.rarity] || RARITY.common;
    let container = document.getElementById('badge-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'badge-toast-container';
        document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = 'badge-toast-item';
    el.style.borderColor = r.color;
    el.style.boxShadow = r.glow;
    el.innerHTML = `
        <div class="bti-icon">${ach.icon}</div>
        <div class="bti-body">
            <div class="bti-title">Badge Unlocked!</div>
            <div class="bti-name" style="color:${r.color};">${ach.name}</div>
            <div class="bti-rarity" style="color:${r.color};opacity:0.7;">${r.label}</div>
        </div>
        <button class="bti-close" onclick="this.closest('.badge-toast-item').remove()">&times;</button>
    `;
    container.appendChild(el);
    requestAnimationFrame(() => el.classList.add('bti-visible'));
    setTimeout(() => { el.classList.remove('bti-visible'); setTimeout(() => el.remove(), 400); }, 5000);
}

function triggerConfetti() {
    if (typeof confetti === 'undefined') return;
    const colors = ['#6366f1', '#a855f7', '#f59e0b', '#10b981', '#60a5fa', '#f472b6', '#ffffff'];
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors });
}

const HCData = {
    beginner: [
        {
            id: "b1",
            title: "1. What is HTML?",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>HTML is the very first skill every web developer learns. Without it, there are no webpages — it is the skeleton that every browser reads to display content on screen.</p>
                </div>

                <h3>What is HTML?</h3>
                <p><strong>HTML</strong> (HyperText Markup Language) is the standard language used to create and structure content on the web. It was invented by <strong>Tim Berners-Lee</strong> in 1991 while working at CERN, and it remains the backbone of every single webpage you visit today.</p>
                <p>HTML is <em>not</em> a programming language — it cannot perform calculations or make decisions. Instead, it is a <strong>markup language</strong>: you wrap content in tags, and the browser reads those tags to decide how to display everything.</p>
                <ul>
                    <li><strong>HyperText</strong> — Text that contains clickable links connecting pages together (the "web" in World Wide Web).</li>
                    <li><strong>Markup</strong> — Annotations written as <code>&lt;tags&gt;</code> that wrap plain text and tell the browser what each piece <em>is</em>: a heading, a paragraph, an image, etc.</li>
                    <li><strong>Language</strong> — A standardised set of rules that every browser in the world understands.</li>
                </ul>

                <h3>HTML Syntax at a Glance</h3>
                <p>Every piece of HTML follows the same simple pattern — an <strong>opening tag</strong>, some <strong>content</strong>, and a <strong>closing tag</strong> (note the forward slash <code>/</code> before the tag name):</p>
                <pre>&lt;!-- Pattern --&gt;
&lt;tagname&gt;Your content here&lt;/tagname&gt;

&lt;!-- Real example --&gt;
&lt;h1&gt;Hello, World!&lt;/h1&gt;    &lt;!-- Displays a large heading --&gt;
&lt;p&gt;I am learning HTML.&lt;/p&gt; &lt;!-- Displays a paragraph of text --&gt;
&#x2192; Expected output: A large bold heading followed by a normal text paragraph.</pre>

                <h3 class="analogy-title">Analogy: The Pizza ðŸ•</h3>
                <p>Think of a webpage like a pizza. <strong>HTML</strong> is the <strong>crust</strong> — it holds everything together and gives the page its shape. <strong>CSS</strong> is the <strong>toppings</strong> — it makes the page look beautiful. <strong>JavaScript</strong> is the <strong>seasoning</strong> — it adds interactivity and action. You can't have the pizza without the crust, and you can't have a webpage without HTML.</p>

                <div class="fact-box">
                    <h4>ðŸ“Œ Key Takeaways</h4>
                    <ul>
                        <li>HTML stands for <strong>HyperText Markup Language</strong>.</li>
                        <li>Tags are written inside angle brackets: <code>&lt;tagname&gt;</code>.</li>
                        <li>Most elements need both an opening tag AND a closing tag with a forward slash.</li>
                        <li>HTML describes <em>structure</em> — CSS handles appearance, JavaScript handles behaviour.</li>
                    </ul>
                </div>

                <div class="warn-box">
                    <h4>⚠️ Common Mistakes</h4>
                    <ul>
                        <li>Forgetting the closing tag — <code>&lt;p&gt;text</code> without <code>&lt;/p&gt;</code> can cause layout problems.</li>
                        <li>Confusing HTML with CSS — HTML structures content, CSS styles it.</li>
                        <li>Mixing uppercase and lowercase tag names — always use <strong>lowercase</strong> in HTML5 (e.g., <code>&lt;p&gt;</code> not <code>&lt;P&gt;</code>).</li>
                    </ul>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Can you define what "HyperText" and "Markup" each mean separately?</li>
                        <li>Can you write a valid opening and closing tag pair from memory?</li>
                        <li>Do you know which web technology styles a page (CSS) vs structures it (HTML)?</li>
                    </ul>
                </div>

                <div class="fact-box">
                    <h4>♿ Accessibility &amp; SEO Tips</h4>
                    <ul>
                        <li><strong>Accessibility:</strong> Always add a <code>lang</code> attribute to the <code>&lt;html&gt;</code> element (e.g., <code>lang="en"</code>) so screen readers pronounce content with the correct language and accent.</li>
                        <li><strong>SEO:</strong> Use meaningful, keyword-rich text inside heading tags — search engines weigh <code>&lt;h1&gt;</code> content most heavily when deciding how to rank your page.</li>
                    </ul>
                </div>
            `,
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <title>My First Page</title>
</head>
<body>
  <!-- Try changing the text inside these tags! -->
  <h1>Hello, World!</h1>
  <p>I am learning HTML today.</p>
</body>
</html>`,
            xp: 15,
            quiz: [
                { q: "What does HTML stand for?", options: ["HyperText Machine Language", "HyperText Markup Language", "Home Tool Markup Language", "HyperLinks and Text Markup Language"], a: 1 },
                { q: "HTML is primarily responsible for...", options: ["Styling and Colors", "Database Management", "Structure and Semantics", "Server-Side Logic"], a: 2 },
                { q: "Which symbol is used in a CLOSING HTML tag?", options: ["!", "?", "/", "\\"], a: 2 },
                { q: "Who invented HTML in 1991?", options: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Linus Torvalds"], a: 1 },
                { q: "In the 'Pizza' analogy, what does HTML represent?", options: ["The Toppings", "The Seasoning", "The Crust", "The Delivery Box"], a: 2 }
            ],
            dragDrop: ["<!DOCTYPE html>", "<html>", "<head>", "<body>", "<h1>Title</h1>", "</body>", "</html>"]
        },
        {
            id: "b2",
            title: "2. HTML Document Structure",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Every valid HTML page must follow the same skeleton. Without this structure, browsers enter "quirks mode" and have to guess your intentions — which leads to broken layouts, failed SEO audits, and poor accessibility scores.</p>
                </div>

                <h3>The Standard HTML Skeleton</h3>
                <p>Think of a proper HTML document like a house being built — everything must go in the right order before the next step can begin. Here is the mandatory skeleton every page needs:</p>

                <pre>&lt;!DOCTYPE html&gt;            &lt;!-- 1. Declaration: use HTML5 standards --&gt;
&lt;html lang="en"&gt;           &lt;!-- 2. Root element: wraps the entire page --&gt;
&lt;head&gt;                     &lt;!-- 3. Head: invisible setup information --&gt;
  &lt;meta charset="UTF-8"&gt;   &lt;!--    Supports all characters (accents, emojis) --&gt;
  &lt;title&gt;My Page&lt;/title&gt;  &lt;!--    Text shown in the browser tab --&gt;
&lt;/head&gt;
&lt;body&gt;                     &lt;!-- 4. Body: everything the user sees --&gt;
  &lt;h1&gt;Welcome!&lt;/h1&gt;
  &lt;p&gt;My first proper page.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;
&#x2192; Output: Browser tab shows "My Page"; page displays heading and paragraph.</pre>

                <h4>What Each Part Does</h4>
                <ul>
                    <li><code>&lt;!DOCTYPE html&gt;</code> — Not a tag but a declaration that tells the browser: "Use HTML5 rules." Must be on line 1, before anything else.</li>
                    <li><code>&lt;html lang="en"&gt;</code> — The <strong>root element</strong> that wraps everything. The <code>lang</code> attribute tells screen readers and search engines what language the page is in.</li>
                    <li><code>&lt;head&gt;</code> — Contains <strong>metadata</strong> the user never directly sees: the page title, character encoding, linked CSS files, and SEO tags.</li>
                    <li><code>&lt;meta charset="UTF-8"&gt;</code> — Ensures every character on your page (accented letters, emoji, mathematical symbols) renders correctly. Without it, special characters appear as gibberish.</li>
                    <li><code>&lt;title&gt;</code> — The text shown in the browser tab and used by Google as your page's headline in search results. Keep it under 60 characters.</li>
                    <li><code>&lt;body&gt;</code> — Everything the user <strong>sees and interacts with</strong> goes here: headings, text, images, buttons, forms, tables.</li>
                </ul>

                <h3 class="analogy-title">Analogy: The Digital House 🏠</h3>
                <p><code>&lt;!DOCTYPE html&gt;</code> is the building permit — you get it before laying a single brick. <code>&lt;html&gt;</code> is the plot of land everything sits on. <code>&lt;head&gt;</code> is the utility room — full of wiring and plumbing you never see but desperately need. <code>&lt;body&gt;</code> is every room your guest actually walks through.</p>

                <div class="fact-box">
                    <h4>ðŸ“Œ Key Takeaways</h4>
                    <ul>
                        <li><code>&lt;!DOCTYPE html&gt;</code> must be the absolute first line — no blank lines before it.</li>
                        <li>Always add <code>lang="en"</code> (or your page's language) to <code>&lt;html&gt;</code>.</li>
                        <li><strong>head = invisible setup. body = visible content.</strong></li>
                        <li><code>charset="UTF-8"</code> prevents broken special characters — always include it.</li>
                    </ul>
                </div>

                <div class="warn-box">
                    <h4>⚠️ Common Mistakes</h4>
                    <ul>
                        <li>Placing visible content like <code>&lt;h1&gt;</code> inside <code>&lt;head&gt;</code> — it won't display on screen.</li>
                        <li>Omitting <code>&lt;!DOCTYPE html&gt;</code> — the browser enters "quirks mode" and renders your page unpredictably.</li>
                        <li>Forgetting closing tags for <code>&lt;/head&gt;</code>, <code>&lt;/body&gt;</code>, or <code>&lt;/html&gt;</code> — validators will flag these as errors.</li>
                    </ul>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What are the four mandatory parts of an HTML document in the correct order?</li>
                        <li>What content belongs in <code>&lt;head&gt;</code> vs <code>&lt;body&gt;</code>?</li>
                        <li>What does <code>charset="UTF-8"</code> prevent?</li>
                    </ul>
                </div>

                <div class="fact-box">
                    <h4>♿ Accessibility &amp; SEO Tips</h4>
                    <ul>
                        <li><strong>Accessibility:</strong> The <code>lang</code> attribute on <code>&lt;html&gt;</code> is essential — it tells screen readers which language pronunciation rules to apply. Omitting it is a WCAG accessibility failure.</li>
                        <li><strong>SEO:</strong> The <code>&lt;title&gt;</code> tag is Google's primary signal for what your page is about. Write a unique, descriptive title for every page (under 60 characters).</li>
                    </ul>
                </div>
            `,
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Structured Page</title>
</head>
<body>
  <!-- All visible content lives inside body -->
  <h1>Welcome to My Page!</h1>
  <p>This is a fully valid HTML5 document.</p>
</body>
</html>`,
            xp: 20,
            quiz: [
                { q: "What is the purpose of <!DOCTYPE html>?", options: ["Links a CSS file", "Creates the page heading", "Tells the browser to use HTML5 standards mode", "Starts the body"], a: 2 },
                { q: "Where does visible content (headings, paragraphs, images) go?", options: ["<head>", "<meta>", "<body>", "<title>"], a: 2 },
                { q: "What is the root (outermost) element of an HTML document?", options: ["<body>", "<root>", "<html>", "<base>"], a: 2 },
                { q: "What does <meta charset=\"UTF-8\"> do?", options: ["Speeds up the page", "Sets the background colour", "Ensures all characters (accents, emojis) display correctly", "Adds a stylesheet"], a: 2 },
                { q: "Which attribute on <html> helps screen readers use the correct language?", options: ["charset", "lang", "dir", "id"], a: 1 }
            ],
            dragDrop: ["<!DOCTYPE html>", "<html>", "<head>", "<title>", "</head>", "<body>", "<h1>", "</h1>", "</body>", "</html>"]
        },

        {
            id: "b3",
            title: "3. Headings & Paragraphs",
            content: `
                <h3>Hierarchy & Semantics</h3>
                <p>HTML has six heading levels.</p>
                <ul>
                    <li><code>&lt;h1&gt;</code> — The <strong>main title</strong> of the entire page. Use exactly <strong>one per page</strong>.</li>
                    <li><code>&lt;h2&gt;</code> — Major section headings (like chapters in a book).</li>
                    <li><code>&lt;h3&gt;</code> to <code>&lt;h6&gt;</code> — Progressively deeper sub-headings within each section.</li>
                </ul>

                <pre>&lt;h1&gt;Space Exploration&lt;/h1&gt;   &lt;!-- Page's main title — only one --&gt;
&lt;h2&gt;The Solar System&lt;/h2&gt;   &lt;!-- Major section --&gt;
&lt;h3&gt;Planet Mars&lt;/h3&gt;        &lt;!-- Sub-section inside Solar System --&gt;
&lt;p&gt;Mars is the fourth planet from the sun.&lt;/p&gt;
&lt;p&gt;It has two moons: Phobos and Deimos.&lt;/p&gt;
&#x2192; Output: Progressively smaller headings followed by two spaced paragraphs.</pre>

                <h3>Paragraphs — Text Blocks with Breathing Room</h3>
                <p>The <code>&lt;p&gt;</code> tag groups text into a paragraph block. Browsers automatically add margin (whitespace) above and below each <code>&lt;p&gt;</code>, creating natural visual separation between sections of text.</p>
                <p>Never use blank <code>&lt;br&gt;</code> tags just to create space between paragraphs — that is a job for CSS margins. Use <code>&lt;p&gt;</code> to mark up distinct text ideas and let the browser handle the spacing.</p>

                <h3 class="analogy-title">Analogy: The Newspaper 📰</h3>
                <p>A newspaper has one massive headline (h1), then section names like "Sports" and "Finance" (h2), then individual story titles (h3), then paragraphs of text. Your webpage should follow the same logical hierarchy.</p>

                <div class="fact-box">
                    <h4>ðŸ“Œ Key Takeaways</h4>
                    <ul>
                        <li>Use only <strong>one <code>&lt;h1&gt;</code></strong> per page — it defines the page's single main topic.</li>
                        <li>Never skip heading levels (don't jump from h1 straight to h4).</li>
                        <li>Use <code>&lt;p&gt;</code> for every block of text — don't use <code>&lt;br&gt;</code> to fake spacing.</li>
                        <li>Pick headings for their <em>semantic meaning</em>, not their visual size.</li>
                    </ul>
                </div>

                <div class="warn-box">
                    <h4>⚠️ Common Mistakes</h4>
                    <ul>
                        <li>Using multiple <code>&lt;h1&gt;</code> tags — this confuses search engines and screen reader users who rely on heading structure to navigate.</li>
                        <li>Choosing a heading level purely because of its default font size (use CSS for that instead).</li>
                        <li>Nesting a <code>&lt;p&gt;</code> inside another <code>&lt;p&gt;</code> — invalid HTML that breaks layout unpredictably.</li>
                    </ul>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>How many <code>&lt;h1&gt;</code> tags are allowed on a single page?</li>
                        <li>What does a <code>&lt;p&gt;</code> tag automatically add around its content?</li>
                        <li>Which heading level is the <em>least</em> important — h1 or h6?</li>
                    </ul>
                </div>

                <div class="fact-box">
                    <h4>♿ Accessibility &amp; SEO Tips</h4>
                    <ul>
                        <li><strong>Accessibility:</strong> Screen reader users navigate pages by jumping between headings — a clear h1 → h2 → h3 order makes your page usable for everyone, not just sighted users.</li>
                        <li><strong>SEO:</strong> Your <code>&lt;h1&gt;</code> text is a primary ranking signal. Make it descriptive and include your main keyword — but write it for people first, search engines second.</li>
                    </ul>
                </div>
            `,
            starterCode: `<h1>Main Topic: Space Travel</h1>

<h2>Subtopic: The Moon</h2>
<p>The Moon is Earth's only natural satellite, orbiting every 27 days.</p>

<h2>Subtopic: Mars</h2>
<p>Mars is the red planet — named after the Roman god of war.</p>
<h3>Moons of Mars</h3>
<p>Mars has two small moons called Phobos and Deimos.</p>`,
            xp: 15,
            quiz: [
                { q: "How many <h1> tags should a page have?", options: ["As many as needed", "Two", "One", "Zero"], a: 2 },
                { q: "Which heading tag is the LEAST important?", options: ["h1", "h3", "h5", "h6"], a: 3 },
                { q: "What does a <p> tag automatically add around text?", options: ["A border", "A background colour", "Margin (whitespace)", "Bold styling"], a: 2 },
                { q: "Which is the correct heading hierarchy order?", options: ["h3 → h1 → h2", "h1 → h2 → h3", "h6 → h3 → h1", "h2 → h4 → h1"], a: 1 },
                { q: "Why should you avoid choosing headings purely by visual size?", options: ["It adds extra CSS", "Headings carry semantic meaning used by SEO and screen readers", "It slows page load", "Browsers ignore font size on headings"], a: 1 }
            ]
        },
        {
            id: "b4",
            title: "4. Text Formatting",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Text formatting tags are not just about making things look bold or italic — the <em>semantic</em> ones carry real meaning that screen readers, search engines, and developer tools all use to understand your content's importance and intent.</p>
                </div>

                <h3>Semantic vs Visual Formatting</h3>
                <p>HTML5 draws a clear line between tags that carry <strong>meaning</strong> and tags that are purely <strong>visual</strong>. Rule of thumb: always prefer the semantic tag unless you genuinely only want a visual effect with no underlying importance.</p>

                <ul>
                    <li><code>&lt;strong&gt;</code> — <strong>Semantic importance</strong>. Screen readers emphasise this word. Renders bold by default.</li>
                    <li><code>&lt;em&gt;</code> — <em>Stressed emphasis</em>. Screen readers change tone here. Renders italic by default.</li>
                    <li><code>&lt;b&gt;</code> — Bold text with <em>no semantic meaning</em>. Use for keywords, product names, or UI labels.</li>
                    <li><code>&lt;i&gt;</code> — Italic with no semantic meaning. Use for technical terms, foreign words, or internal thoughts.</li>
                    <li><code>&lt;del&gt;</code> — <del>Deleted text</del>. Marks content that was removed. Renders as strikethrough.</li>
                    <li><code>&lt;ins&gt;</code> — <ins>Inserted text</ins>. Marks newly added content. Renders underlined.</li>
                    <li><code>&lt;mark&gt;</code> — <mark>Highlighted text</mark>. Like a yellow marker pen on important terms.</li>
                    <li><code>&lt;small&gt;</code> — <small>Fine print</small> or supplementary side comments.</li>
                </ul>

                <pre>&lt;!-- Semantic importance vs visual bold --&gt;
&lt;p&gt;Do &lt;strong&gt;NOT&lt;/strong&gt; click that red button!&lt;/p&gt;  &lt;!-- screen reader stresses "NOT" --&gt;
&lt;p&gt;Buy the &lt;b&gt;Pro Plan&lt;/b&gt; for best results.&lt;/p&gt;       &lt;!-- just bold, no meaning --&gt;

&lt;!-- Crossed-out sale price with insertion --&gt;
&lt;p&gt;Price: &lt;del&gt;$99&lt;/del&gt; now &lt;ins&gt;$49&lt;/ins&gt;!&lt;/p&gt;    &lt;!-- shows price change clearly --&gt;

&lt;!-- Highlighting key terms --&gt;
&lt;p&gt;Search results for &lt;mark&gt;HTML tutorial&lt;/mark&gt; found.&lt;/p&gt;
&#x2192; Each line applies its respective visual formatting in the browser.</pre>

                <h3 class="analogy-title">Analogy: Volume Control ðŸ”Š</h3>
                <p>Using <code>&lt;b&gt;</code> is like typing in a louder font — people see it is bold but don't know why. Using <code>&lt;strong&gt;</code> is like actually raising your voice: everyone, including your screen reader, knows this content is genuinely important.</p>

                <div class="fact-box">
                    <h4>ðŸ“Œ Key Takeaways</h4>
                    <ul>
                        <li>Prefer <code>&lt;strong&gt;</code> over <code>&lt;b&gt;</code> and <code>&lt;em&gt;</code> over <code>&lt;i&gt;</code> for meaningful emphasis.</li>
                        <li>Use <code>&lt;del&gt;</code> for sale prices, corrections, or tracked document changes.</li>
                        <li>Use <code>&lt;mark&gt;</code> to highlight important terms or search result matches.</li>
                        <li>Appearance (bold/italic) without meaning should come from CSS, not from presentational tags.</li>
                    </ul>
                </div>

                <div class="warn-box">
                    <h4>⚠️ Common Mistakes</h4>
                    <ul>
                        <li>Using <code>&lt;b&gt;</code> when you actually mean something is <em>important</em> — use <code>&lt;strong&gt;</code> instead so screen readers pick it up.</li>
                        <li>Overusing <code>&lt;strong&gt;</code> on too many words — if everything is important, nothing is important.</li>
                        <li>Confusing <code>&lt;i&gt;</code> and <code>&lt;em&gt;</code> — they look identical visually, but screen readers treat them very differently.</li>
                    </ul>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What is the key difference between <code>&lt;strong&gt;</code> and <code>&lt;b&gt;</code>?</li>
                        <li>Which tag would you use for a crossed-out sale price?</li>
                        <li>Which tag highlights text like a marker pen?</li>
                    </ul>
                </div>

                <div class="fact-box">
                    <h4>♿ Accessibility &amp; SEO Tips</h4>
                    <ul>
                        <li><strong>Accessibility:</strong> Screen readers announce <code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code> with vocal stress — use them for genuinely critical words so users with visual impairments don't miss important information.</li>
                        <li><strong>SEO:</strong> Search engines give slightly more weight to terms inside <code>&lt;strong&gt;</code> — use it sparingly for your most important keywords on the page.</li>
                    </ul>
                </div>
            `,
            starterCode: `<!-- Semantic importance -->
<p>Do <strong>NOT</strong> enter your password on untrusted sites.</p>

<!-- Visual bold for UI label -->
<p>Click the <b>Submit</b> button to continue.</p>

<!-- Sale price with deletion + insertion -->
<p>Price: <del>$99</del> now only <ins>$49</ins>!</p>

<!-- Highlight key search term -->
<p>You searched for: <mark>HTML basics</mark></p>

<!-- Fine print -->
<p><small>Terms and conditions apply.</small></p>`,
            xp: 15,
            quiz: [
                { q: "Which tag denotes genuine semantic IMPORTANCE (not just bold styling)?", options: ["<b>", "<bold>", "<strong>", "<big>"], a: 2 },
                { q: "Which tag creates strikethrough to show deleted/removed content?", options: ["<strike>", "<del>", "<s>", "<remove>"], a: 1 },
                { q: "What does <mark> do to text?", options: ["Makes it bold", "Highlights it like a marker pen", "Underlines it", "Makes it smaller"], a: 1 },
                { q: "What is the key difference between <b> and <strong>?", options: ["No difference — identical", "<b> is for headings only", "<strong> carries semantic importance; <b> is purely visual", "<b> is newer than <strong>"], a: 2 },
                { q: "Which tag is best for a foreign word or technical term in italics?", options: ["<em>", "<i>", "<cite>", "<span>"], a: 1 }
            ]
        },

        {
            id: "b5",
            title: "5. Links & Anchor Tags",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Links are literally what makes the web a "web" — they connect pages, resources, and sections together. Knowing all the link attributes lets you control where users go, how safely they get there, and how search engines understand your site structure.</p>
                </div>

                <h3>The Anchor Tag — HTML's Teleporter</h3>
                <p>The <code>&lt;a&gt;</code> (anchor) tag creates a hyperlink. It wraps around text or an image and turns it into something the user can click. The destination is set using the <code>href</code> attribute (short for <strong>Hypertext REFerence</strong>).</p>

                <ul>
                    <li><code>href="URL"</code> — The destination. Can be a full URL, a relative path, a fragment ID, or even an email address.</li>
                    <li><code>target="_blank"</code> — Opens the link in a <strong>new browser tab</strong>. Use sparingly — opening too many new tabs disrupts user flow.</li>
                    <li><code>rel="noopener noreferrer"</code> — Always pair this with <code>target="_blank"</code>. It prevents the new tab from accessing your page's window object (a security best practice).</li>
                    <li><code>href="#section-id"</code> — A <strong>fragment link</strong> that scrolls to an element with that ID on the same page.</li>
                    <li><code>href="mailto:user@example.com"</code> — Opens the user's email client with your address pre-filled.</li>
                </ul>

                <pre>&lt;!-- External link — opens in new tab securely --&gt;
&lt;a href="https://www.bbc.co.uk" target="_blank" rel="noopener noreferrer"&gt;BBC News&lt;/a&gt;

&lt;!-- Internal link — goes to another page in your site --&gt;
&lt;a href="about.html"&gt;About Us&lt;/a&gt;

&lt;!-- Fragment link — jumps to an element with id="contact" on THIS page --&gt;
&lt;a href="#contact"&gt;Jump to Contact Section&lt;/a&gt;
&lt;section id="contact"&gt;...&lt;/section&gt;   &lt;!-- the target element --&gt;

&lt;!-- Email link --&gt;
&lt;a href="mailto:hello@mysite.com"&gt;Email Us&lt;/a&gt;
&#x2192; Output: Coloured, clickable hyperlinks; clicking each does its respective action.</pre>

                <h3 class="analogy-title">Analogy: Teleportation ðŸš€</h3>
                <p>The <code>&lt;a&gt;</code> tag is a teleporter capsule. The text inside is the label on the door. The <code>href</code> attribute is the destination coordinate — without it, the capsule is sealed shut and goes nowhere. With <code>target="_blank"</code> you send the user to a parallel universe (new tab) instead of replacing the current one.</p>

                <div class="fact-box">
                    <h4>ðŸ“Œ Key Takeaways</h4>
                    <ul>
                        <li><code>href</code> is the essential attribute — without it, the element is just styled text with no destination.</li>
                        <li>Always add <code>rel="noopener noreferrer"</code> when using <code>target="_blank"</code>.</li>
                        <li>Fragment links (<code>href="#id"</code>) are ideal for in-page navigation and "Back to top" buttons.</li>
                        <li>Use descriptive link text like "Read the full report" — never "click here" or "here".</li>
                    </ul>
                </div>

                <div class="warn-box">
                    <h4>⚠️ Common Mistakes</h4>
                    <ul>
                        <li>Using <code>target="_blank"</code> without <code>rel="noopener noreferrer"</code> — exposes your page to a subtle security attack called "reverse tabnapping".</li>
                        <li>Writing link text as "click here" — meaningless for screen reader users who hear links listed out of context.</li>
                        <li>Forgetting quotes around the href value — <code>href=https://example.com</code> breaks in most browsers.</li>
                    </ul>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Which attribute defines where a link goes?</li>
                        <li>How do you make a link open in a new tab securely?</li>
                        <li>What prefix makes a link scroll to a section on the same page?</li>
                    </ul>
                </div>

                <div class="fact-box">
                    <h4>♿ Accessibility &amp; SEO Tips</h4>
                    <ul>
                        <li><strong>Accessibility:</strong> Screen reader users often hear a list of all links on the page read out. "Click here" tells them nothing — use descriptive link text like "Download the HTML guide (PDF)" so they know exactly where the link leads.</li>
                        <li><strong>SEO:</strong> The text inside your <code>&lt;a&gt;</code> tag (anchor text) is a significant ranking signal — search engines use it to understand the topic of the destination page, so make it relevant and descriptive.</li>
                    </ul>
                </div>
            `,
            starterCode: `<!-- External link with security attributes -->
<p>Visit <a href="https://www.w3schools.com" target="_blank" rel="noopener noreferrer">W3Schools</a> (opens new tab)</p>

<!-- Internal page link -->
<p>Go to our <a href="about.html">About page</a></p>

<!-- Fragment link — jumps to an element on this page -->
<p><a href="#intro">Back to Introduction</a></p>
<h2 id="intro">Introduction</h2>
<p>Welcome to the page!</p>

<!-- Email link -->
<p><a href="mailto:hello@example.com">Contact the team</a></p>`,
            xp: 20,
            quiz: [
                { q: "Which attribute defines where a hyperlink goes?", options: ["src", "link", "href", "url"], a: 2 },
                { q: "How do you open a link in a new browser tab?", options: ["new='tab'", "target='_blank'", "target='new'", "window='blank'"], a: 1 },
                { q: "Which attribute should ALWAYS accompany target='_blank' for security?", options: ["rel='nofollow'", "rel='noopener noreferrer'", "type='external'", "secure='true'"], a: 1 },
                { q: "What does href=\"#contact\" do?", options: ["Opens an external site", "Creates an email link", "Scrolls to an element with id='contact' on the same page", "Links to a contact.html file"], a: 2 },
                { q: "Why should you avoid link text like 'click here'?", options: ["It is not a valid HTML value", "Screen readers read links out of context — 'click here' is meaningless", "Search engines penalise it", "It exceeds the character limit"], a: 1 }
            ]
        },

        {
            id: "b6",
            title: "6. Images",
            content: `
                <h3>The Img Tag</h3>
                <p>Images bring color to the web.</p>
                <ul>
                    <li>The <code>&lt;img&gt;</code> tag does <strong>not</strong> have a closing tag (it is a void element).</li>
                    <li>The <code>alt</code> attribute provides description for <strong>Accessibility</strong> and Screen Readers.</li>
                </ul>
                
                <div class="challenge-clue">
                    <h4>ðŸ’¡ Challenge Clue</h4>
                    <p>If the image breaks, the Alt text will save the day.</p>
                </div>
            `,
            starterCode: `<h2>My Cat Gallery</h2>
<img src="https://placekitten.com/200/200" alt="A cute fluffy kitten">
<img src="https://placekitten.com/201/201" alt="Another adorable cat">`,
            xp: 15,
            quiz: [
                { q: "Does the <img> tag have a closing tag?", options: ["Yes", "No", "Sometimes", "Only in HTML4"], a: 1 },
                { q: "Why is the 'alt' attribute important?", options: ["It makes the image load faster", "It styles the border", "For Screen Readers & Accessibility", "It creates a tooltip"], a: 2 }
            ]
        },
        {
            id: "b7",
            title: "7. Lists (Ordered & Unordered)",
            content: `
                <h3>Grouping Content</h3>
                <p>We use lists to organize items.</p>
                <ul>
                    <li><code>&lt;ol&gt;</code>: <strong>Ordered List</strong> (numbered 1, 2, 3).</li>
                    <li><code>&lt;ul&gt;</code>: Unordered List (bullets).</li>
                    <li><code>&lt;li&gt;</code>: The <strong>child element</strong> that holds each list item.</li>
                </ul>

                <div class="challenge-clue">
                    <h4>ðŸ’¡ Challenge Clue</h4>
                    <p>You can put a list inside another list!</p>
                </div>
            `,
            starterCode: `<h3>Grocery List (Unordered)</h3>
<ul>
  <li>Milk</li>
  <li>Eggs</li>
</ul>

<h3>Top 3 Movies (Ordered)</h3>
<ol>
  <li>Inception</li>
  <li>The Matrix</li>
  <li>Interstellar</li>
</ol>`,
            xp: 15,
            quiz: [
                { q: "Which tag is for a numbered list?", options: ["<ul>", "<dl>", "<ol>", "<list>"], a: 2 },
                { q: "What acts as the child element for both <ul> and <ol>?", options: ["<item>", "<li>", "<dt>", "<p>"], a: 1 }
            ]
        },
        {
            id: "b8",
            title: "8. Basic Tables",
            content: `
                <h3>Tabular Data</h3>
                <p>Tables organize data into rows and columns.</p>
                <ul>
                    <li><code>&lt;tr&gt;</code> stands for <strong>Table Row</strong>.</li>
                    <li><code>&lt;th&gt;</code> stands for <strong>Table Header</strong> cell.</li>
                    <li><code>&lt;td&gt;</code> stands for Table Data cell.</li>
                </ul>

                <div class="challenge-clue">
                    <h4>ðŸ’¡ Challenge Clue</h4>
                    <p>Rows go left-to-right, columns go top-to-bottom.</p>
                </div>
            `,
            starterCode: `<table border="1">
  <tr>
    <th>Villain</th>
    <th>Power Level</th>
    <th>Nemesis</th>
  </tr>
  <tr>
    <td>Joker</td>
    <td>85</td>
    <td>Batman</td>
  </tr>
  <tr>
    <td>Thanos</td>
    <td>9000</td>
    <td>Avengers</td>
  </tr>
</table>`,
            xp: 20,
            quiz: [
                { q: "What does <tr> stand for?", options: ["Table Right", "Table Row", "Table Record", "Tabular Row"], a: 1 },
                { q: "Which tag is used for the header cells?", options: ["<head>", "<th>", "<header>", "<td>"], a: 1 }
            ]
        }
    ],
    intermediate: [
        {
            id: "i1",
            title: "9. Semantic HTML",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Using the right HTML element for the right purpose — called <em>semantic HTML</em> — is one of the highest-leverage skills in web development. It gives your content meaning, not just appearance, and is the foundation of accessibility and SEO.</p>
                </div>

                <h3>Meaning over Presentation</h3>
                <p>Before HTML5, developers built every page with nested <code>&lt;div&gt;</code> tags. Search engines and screen readers couldn't tell what was the page header, which text was a navigation menu, or where the main article was. HTML5 introduced a set of <strong>semantic elements</strong> whose tag names describe the role of the content they contain.</p>

                <ul>
                    <li><code>&lt;header&gt;</code> — The top of a page <strong>or section</strong>. Contains the logo, site title, and main navigation.</li>
                    <li><code>&lt;nav&gt;</code> — A block of <strong>major navigation links</strong>. Use only for primary/secondary site navigation, not every group of links.</li>
                    <li><code>&lt;main&gt;</code> — The <strong>unique, primary content</strong> of the page. Only one per page. Excludes headers, footers, navs, and sidebars.</li>
                    <li><code>&lt;article&gt;</code> — Self-contained content that makes sense on its own: a blog post, news story, forum post, or user comment.</li>
                    <li><code>&lt;section&gt;</code> — A thematic grouping within a page (like a chapter). Should have its own heading.</li>
                    <li><code>&lt;aside&gt;</code> — Content tangentially related to the main content: sidebars, pull quotes, related links.</li>
                    <li><code>&lt;footer&gt;</code> — Bottom-of-page info: copyright, contact links, secondary navigation.</li>
                </ul>

                <pre>&lt;!-- Semantic page structure --&gt;
&lt;header&gt;
  &lt;h1&gt;The Daily Code&lt;/h1&gt;        &lt;!-- site name --&gt;
  &lt;nav&gt;
    &lt;a href="#news"&gt;News&lt;/a&gt;      &lt;!-- primary nav links --&gt;
    &lt;a href="#sport"&gt;Sports&lt;/a&gt;
  &lt;/nav&gt;
&lt;/header&gt;

&lt;main&gt;
  &lt;article&gt;                        &lt;!-- self-contained story --&gt;
    &lt;h2&gt;Semantic Web Rises!&lt;/h2&gt;
    &lt;p&gt;Developers everywhere rejoice...&lt;/p&gt;
  &lt;/article&gt;
  &lt;aside&gt;Related articles&lt;/aside&gt;  &lt;!-- supplementary --&gt;
&lt;/main&gt;

&lt;footer&gt;&amp;copy; 2026 The Daily Code&lt;/footer&gt;
&#x2192; Output: A well-structured page that browsers, screen readers, and Google all understand.</pre>

                <h3 class="analogy-title">Analogy: The Newspaper 📰</h3>
                <p>A newspaper has one big headline (header), navigation links to sections (nav), main news stories (article elements), a sidebar for crosswords and ads (aside), and a tiny footer with the publisher's address. Your HTML should mirror that same logical layout — not just random boxes.</p>

                <div class="fact-box">
                    <h4>ðŸ“Œ Key Takeaways</h4>
                    <ul>
                        <li>Use <code>&lt;article&gt;</code> for content that can be extracted and published elsewhere on its own.</li>
                        <li>Use <code>&lt;section&gt;</code> for thematic chapters within a page — always give it a heading.</li>
                        <li>Only one <code>&lt;main&gt;</code> per page — it wraps the unique content, not shared chrome.</li>
                        <li>Semantic HTML gives you accessibility wins for free — no extra ARIA needed for properly structured pages.</li>
                    </ul>
                </div>

                <div class="warn-box">
                    <h4>⚠️ Common Mistakes</h4>
                    <ul>
                        <li>Using <code>&lt;section&gt;</code> as a generic container instead of a thematic grouping — if it has no heading, you probably want <code>&lt;div&gt;</code>.</li>
                        <li>Putting multiple <code>&lt;main&gt;</code> elements on one page — there can only be one dominant content area.</li>
                        <li>Using <code>&lt;header&gt;</code> or <code>&lt;footer&gt;</code> only as page-level wrappers — they can also be used inside <code>&lt;article&gt;</code> to mark up a story's own header and footer.</li>
                    </ul>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Which element wraps self-contained content like a blog post?</li>
                        <li>What is the difference between <code>&lt;article&gt;</code> and <code>&lt;section&gt;</code>?</li>
                        <li>How many <code>&lt;main&gt;</code> tags are allowed per page?</li>
                    </ul>
                </div>

                <div class="fact-box">
                    <h4>♿ Accessibility &amp; SEO Tips</h4>
                    <ul>
                        <li><strong>Accessibility:</strong> Screen reader users can navigate by landmark (header, main, nav, footer). A semantically structured page lets them jump directly to the content they want without tabbing through every element.</li>
                        <li><strong>SEO:</strong> Google's crawlers understand <code>&lt;article&gt;</code> content as a primary piece of publishable content, which can improve its indexing and ranking for relevant queries.</li>
                    </ul>
                </div>
            `,
            starterCode: `<header>
  <h1>The Daily Code</h1>
  <nav>
    <a href="#news">News</a> |
    <a href="#sport">Sports</a> |
    <a href="#tech">Tech</a>
  </nav>
</header>

<main>
  <article id="news">
    <h2>Semantic Web Rises!</h2>
    <p>Developers everywhere are switching to proper HTML5 semantics.</p>
    <footer>
      <p>Published by <strong>The Daily Code Team</strong></p>
    </footer>
  </article>

  <aside>
    <h3>Related Stories</h3>
    <ul>
      <li><a href="#">CSS Grid Guide</a></li>
      <li><a href="#">Accessibility 101</a></li>
    </ul>
  </aside>
</main>

<footer>
  <p>&copy; 2026 The Daily Code — Built with semantic HTML</p>
</footer>`,
            xp: 25,
            quiz: [
                { q: "Which tag is best for a self-contained blog post or news story?", options: ["<div>", "<section>", "<article>", "<span>"], a: 2 },
                { q: "What is the primary benefit of using Semantic HTML?", options: ["Faster page load", "Better colours", "Improved SEO and Accessibility", "Smaller file size"], a: 2 },
                { q: "Which element represents the UNIQUE main content of a page?", options: ["<body>", "<main>", "<content>", "<section>"], a: 1 },
                { q: "What is <aside> used for?", options: ["Page sidebar or tangentially related content", "The primary navigation", "The page title area", "Footer links"], a: 0 },
                { q: "How many <main> elements should a page have?", options: ["As many as needed", "Two (desktop and mobile)", "One", "Zero — use <div> instead"], a: 2 }
            ]
        },
        {
            id: "i2",
            title: "10. Forms Advanced",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Forms are how websites collect user data — from login boxes to checkout pages to surveys. Knowing how to build forms that are secure, accessible, and fully functional is an essential skill for every web developer.</p>
                </div>

                <h3>The Full Form Toolkit</h3>
                <p>A form begins with <code>&lt;form&gt;</code> and ends with <code>&lt;/form&gt;</code>. The <code>action</code> attribute tells the browser <em>where</em> to send the data; the <code>method</code> attribute tells it <em>how</em>.</p>
                <ul>
                    <li><code>method="GET"</code> — Appends data to the URL (visible in the address bar). Use for searches and filters — <strong>never for passwords</strong>.</li>
                    <li><code>method="POST"</code> — Sends data inside the request body, hidden from the URL. Use for any sensitive or large data.</li>
                </ul>

                <h4>Input Types</h4>
                <ul>
                    <li><code>type="text"</code> — Single-line text. Default type.</li>
                    <li><code>type="email"</code> — Validates email format on submit.</li>
                    <li><code>type="password"</code> — Masks characters as the user types.</li>
                    <li><code>type="checkbox"</code> — Can check <strong>multiple</strong> options at once.</li>
                    <li><code>type="radio"</code> — Select <strong>only one</strong> from a group. Radios with the same <code>name</code> are linked.</li>
                    <li><code>type="submit"</code> — Submits the form. Always include one.</li>
                    <li><code>&lt;select&gt;</code> — A dropdown list of <code>&lt;option&gt;</code> items.</li>
                    <li><code>&lt;textarea&gt;</code> — Multi-line text block. Use for messages and bio fields.</li>
                </ul>

                <pre>&lt;form action="/register" method="POST"&gt;

  &lt;!-- Text input linked to its label --&gt;
  &lt;label for="name"&gt;Full Name:&lt;/label&gt;
  &lt;input id="name" type="text" name="name" required&gt;

  &lt;!-- Password field --&gt;
  &lt;label for="pwd"&gt;Password:&lt;/label&gt;
  &lt;input id="pwd" type="password" name="password" required&gt;

  &lt;!-- Radio buttons — same name groups them --&gt;
  &lt;p&gt;Skill Level:&lt;/p&gt;
  &lt;input type="radio" name="level" value="beginner" id="beg"&gt;
  &lt;label for="beg"&gt;Beginner&lt;/label&gt;
  &lt;input type="radio" name="level" value="pro" id="pro"&gt;
  &lt;label for="pro"&gt;Pro&lt;/label&gt;

  &lt;!-- Dropdown --&gt;
  &lt;label for="course"&gt;Course:&lt;/label&gt;
  &lt;select id="course" name="course"&gt;
    &lt;option value="html"&gt;HTML Mastery&lt;/option&gt;
    &lt;option value="css"&gt;CSS Pro&lt;/option&gt;
  &lt;/select&gt;

  &lt;button type="submit"&gt;Register&lt;/button&gt;
&lt;/form&gt;
&#x2192; Output: A registration form with text, password, radio, dropdown, and submit button.</pre>

                <h3 class="analogy-title">Analogy: The Ballot Box 🗳️</h3>
                <p>Checkboxes are like a shopping list — you can tick as many items as you want. Radio buttons are like a ballot — you can only vote for one candidate. Both are grouped by the same <code>name</code> attribute so the browser knows they belong to each other.</p>

                <div class="fact-box">
                    <h4>ðŸ“Œ Key Takeaways</h4>
                    <ul>
                        <li>Always use <code>method="POST"</code> for passwords, personal data, or large payloads.</li>
                        <li>Radio buttons in the same group must share the same <code>name</code> attribute.</li>
                        <li>Every input should have a corresponding <code>&lt;label for="id"&gt;</code> linked by matching <code>id</code>.</li>
                        <li>Use <code>required</code> to prevent empty submissions without writing any JavaScript.</li>
                    </ul>
                </div>

                <div class="warn-box">
                    <h4>⚠️ Common Mistakes</h4>
                    <ul>
                        <li>Using <code>method="GET"</code> for a login form — the password appears in the URL in plain text, visible in browser history and server logs.</li>
                        <li>Forgetting to link <code>&lt;label&gt;</code> to its <code>&lt;input&gt;</code> via matching <code>for</code>/<code>id</code> — the label click won't focus the input, and screen readers won't announce it.</li>
                        <li>Not giving radio buttons in the same group the same <code>name</code> — the browser treats them as separate, allowing multiple to be selected.</li>
                    </ul>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Which form method hides data from the URL?</li>
                        <li>What attribute allows only one radio selection per group?</li>
                        <li>What is the difference between a checkbox and a radio button?</li>
                    </ul>
                </div>

                <div class="fact-box">
                    <h4>♿ Accessibility &amp; SEO Tips</h4>
                    <ul>
                        <li><strong>Accessibility:</strong> Linking <code>&lt;label for="id"&gt;</code> to each input expands the clickable area (users can click the label text, not just the tiny box), and allows screen readers to announce what each field is for.</li>
                        <li><strong>Tip:</strong> Use <code>placeholder</code> only as a hint — never as a replacement for a label. Placeholders disappear when the user starts typing, and screen readers may not announce them consistently.</li>
                    </ul>
                </div>
            `,
            starterCode: `<form action="#" method="POST">
  <!-- Text inputs with matching label/id -->
  <label for="uname">Username:</label>
  <input id="uname" type="text" name="username" required><br><br>

  <label for="email">Email:</label>
  <input id="email" type="email" name="email" required><br><br>

  <label for="pwd">Password:</label>
  <input id="pwd" type="password" name="password" required><br><br>

  <!-- Radio buttons — same name groups them -->
  <p>Skill level:</p>
  <input type="radio" id="beg" name="skill" value="beginner">
  <label for="beg">Beginner</label>
  <input type="radio" id="pro" name="skill" value="pro">
  <label for="pro">Pro</label><br><br>

  <!-- Checkbox -->
  <input type="checkbox" id="agree" name="agree" required>
  <label for="agree">I agree to the terms</label><br><br>

  <!-- Dropdown -->
  <label for="course">Choose course:</label>
  <select id="course" name="course">
    <option value="">--- Select ---</option>
    <option value="html">HTML Mastery</option>
    <option value="css">CSS Pro</option>
  </select><br><br>

  <button type="submit">Create Account</button>
</form>`,
            xp: 25,
            quiz: [
                { q: "Which form method hides data from the URL?", options: ["GET", "POST", "SEND", "PUT"], a: 1 },
                { q: "Which input type allows selecting ONLY ONE option from a group?", options: ["checkbox", "text", "radio", "select"], a: 2 },
                { q: "What attribute links a <label> to its <input>?", options: ["name", "id matched with for", "class", "type"], a: 1 },
                { q: "Which input type would you use for a multi-line text message?", options: ["<input type='multiline'>", "<textarea>", "<input type='text' rows='5'>", "<input type='text-area'>"], a: 1 },
                { q: "Why should you NEVER use GET for a login form?", options: ["GET is slower", "The password appears in the URL and browser history", "Browsers block GET on forms", "POST forms are required by law"], a: 1 }
            ]
        },
        {
            id: "i3", title: "11. Media — Audio & Video",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Adding video and audio directly in HTML — without plugins or third-party embeds — keeps your page fast, accessible, and works on every device. These elements are used on millions of sites for hero videos, podcasts, and background music.</p>
                </div>

                <h3>Native Browser Media</h3>
                <p>HTML5 introduced the <code>&lt;video&gt;</code> and <code>&lt;audio&gt;</code> elements, removing the need for Flash plugins. The browser renders a built-in player directly on the page.</p>
                <h4>Key Attributes</h4>
                <ul>
                    <li><code>controls</code> — shows play/pause/volume UI. Without it, users cannot interact.</li>
                    <li><code>autoplay</code> — starts playing immediately (browsers often require <code>muted</code> too).</li>
                    <li><code>loop</code> — restarts the media when it ends.</li>
                    <li><code>muted</code> — starts with audio off (required for autoplay in Chrome).</li>
                    <li><code>poster="img.jpg"</code> — thumbnail shown before the video plays.</li>
                </ul>
                <h4>Multiple Sources for Compatibility</h4>
                <p>Different browsers support different formats. Use multiple <code>&lt;source&gt;</code> tags and the browser picks the first it supports:</p>
                <pre>&lt;video controls width="640"&gt;
  &lt;source src="film.mp4"  type="video/mp4"&gt;
  &lt;source src="film.webm" type="video/webm"&gt;
  &lt;p&gt;Your browser doesn't support HTML video.&lt;/p&gt;
&lt;/video&gt;</pre>
                <h3 class="analogy-title">Analogy: The Universal Remote ðŸ“º</h3>
                <p>The <code>controls</code> attribute is like giving your TV remote to the user. Without it, the media plays but no one can pause it.</p>
                <div class="fact-box">
                    <h4>ðŸ“Œ Audio works the same way</h4>
                    <p>Replace <code>&lt;video&gt;</code> with <code>&lt;audio&gt;</code> — all the same attributes apply: controls, loop, autoplay.</p>
                </div>
                <div class="warn-box">
                    <h4>⚠️ Autoplay Gotcha</h4>
                    <p>Browsers block autoplay with sound by default. Add <code>muted</code> alongside <code>autoplay</code> to bypass this.</p>
                </div>
                <div class="key-takeaways">
                    <h4>ðŸš€ Key Takeaways</h4>
                    <ul>
                        <li>Use <code>&lt;video&gt;</code> and <code>&lt;audio&gt;</code> for native, plugin-free media playback.</li>
                        <li>Always include the <code>controls</code> attribute unless you are handling playback with JavaScript.</li>
                        <li>Provide multiple <code>&lt;source&gt;</code> formats to ensure your media works in every browser.</li>
                    </ul>
                </div>

                <div class="common-mistakes">
                    <h4>⚠️ Common Media Mistakes</h4>
                    <ul>
                        <li>Forgetting the <code>controls</code> attribute, leaving the user unable to pause or adjust volume.</li>
                        <li>Trying to <code>autoplay</code> with sound, which most modern browsers block.</li>
                        <li>Using only one file format (like .mp4) which might not work in older browsers.</li>
                    </ul>
                </div>

                <div class="a11y-seo-tip">
                    <h4>ðŸ’¡ Accessibility & SEO Tip</h4>
                    <p><strong>Accessibility:</strong> Always provide text alternatives, like <code>&lt;track&gt;</code> for subtitles or a transcription link. <strong>SEO:</strong> Search engines can't "watch" videos yet; use descriptive titles and <code>&lt;track&gt;</code> content to help them understand your media.</p>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Which attribute shows the built-in video controls bar?</li>
                        <li>Why use multiple <code>&lt;source&gt;</code> tags inside <code>&lt;video&gt;</code>?</li>
                        <li>What must you add alongside <code>autoplay</code> to make Chrome allow it?</li>
                    </ul>
                </div>`,
            starterCode: `<h2>Movie Trailer</h2>
<video width="320" height="240" controls poster="thumb.jpg">
  <source src="trailer.mp4"  type="video/mp4">
  <source src="trailer.webm" type="video/webm">
  Your browser does not support HTML5 video.
</video>

<h2>Podcast Episode</h2>
<audio controls>
  <source src="episode1.mp3" type="audio/mpeg">
  Your browser does not support HTML5 audio.
</audio>`,
            xp: 20,
            quiz: [
                { q: "Which attribute shows the video player controls?", options: ["play", "show", "controls", "display"], a: 2 },
                { q: "Why use multiple <source> tags inside <video>?", options: ["For subtitles", "Browser format compatibility", "To loop the video", "For speed"], a: 1 },
                { q: "Which attribute sets a thumbnail before a video loads?", options: ["thumbnail", "src", "poster", "preview"], a: 2 },
                { q: "What is needed for autoplay to work in Chrome?", options: ["A fast connection", "The 'muted' attribute", "JavaScript", "A plugin"], a: 1 },
                { q: "Which element is used for subtitles and captions?", options: ["<caption text>", "<track>", "<subtitles>", "<label>"], a: 1 }
            ],
            dragDrop: ["<video>", "<source src='film.mp4' type='video/mp4'>", "<source src='film.webm' type='video/webm'>", "Fallback text", "</video>"]
        },
        {
            id: "i4", title: "12. HTML Entities & Special Characters",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Every time you show HTML code <em>inside</em> a web page, or type symbols like &copy;, &amp;, or &euro;, you need entities. Without them, angle brackets break your page and certain characters simply won't display correctly across all browsers.</p>
                </div>

                <h3>Why Entities Exist</h3>
                <p>HTML uses <code>&lt;</code> and <code>&gt;</code> as tag delimiters. If you type them literally inside content, the browser thinks you are starting a new tag — breaking your page.</p>
                <p><strong>HTML Entities</strong> are escape codes that let you display reserved characters safely. They always start with <code>&amp;</code> and end with <code>;</code>.</p>
                <h4>Most Common Entities</h4>
                <ul>
                    <li><code>&amp;lt;</code> ? &lt; (less-than sign)</li>
                    <li><code>&amp;gt;</code> ? &gt; (greater-than sign)</li>
                    <li><code>&amp;amp;</code> ? &amp; (ampersand)</li>
                    <li><code>&amp;quot;</code> ? " (double quote)</li>
                    <li><code>&amp;copy;</code> ? © (copyright)</li>
                    <li><code>&amp;reg;</code>| → ® (registered trademark)</li>
                    <li><code>&amp;nbsp;</code> ? non-breaking space (prevents line break)</li>
                    <li><code>&amp;euro;</code>| → € (euro sign)</li>
                </ul>
                <h4>Numeric References</h4>
                <p>You can also use decimal or hex codes: <code>&amp;#60;</code> or <code>&amp;#x3C;</code> both render as &lt;.</p>
                <h3 class="analogy-title">Analogy: The Escape Door ðŸšª</h3>
                <p>Entities are your escape route when a character would otherwise confuse the browser. The <code>&amp;</code> is a signal saying "what follows is not a tag — it's a character code."</p>
                <div class="key-takeaways">
                    <h4>ðŸš€ Key Takeaways</h4>
                    <ul>
                        <li>Entities allow you to display characters that the browser would otherwise interpret as HTML code.</li>
                        <li>Every entity starts with an ampersand (<code>&amp;</code>) and ends with a semicolon (<code>;</code>).</li>
                        <li>Use <code>&amp;lt;</code> for &lt;, <code>&amp;gt;</code> for &gt;, and <code>&amp;amp;</code> for &amp;.</li>
                    </ul>
                </div>

                <div class="common-mistakes">
                    <h4>⚠️ Common Entity Mistakes</h4>
                    <ul>
                        <li>Forgetting the trailing semicolon (<code>;</code>), which can cause rendering bugs.</li>
                        <li>Using a raw <code>&lt;</code> or <code>&amp;</code> inside text, which confuses the browser's parser.</li>
                        <li>Confusing numeric codes (<code>&amp;#60;</code>) with named entities (<code>&amp;lt;</code>).</li>
                    </ul>
                </div>

                <div class="a11y-seo-tip">
                    <h4>ðŸ’¡ Accessibility & SEO Tip</h4>
                    <p><strong>Accessibility:</strong> Screen readers are generally good at reading entities, but avoid unusual symbols if a simple word will do. <strong>SEO:</strong> Entities don't hurt SEO, but clean, readable text is always preferred by search engines.</p>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What character starts every HTML entity?</li>
                        <li>How do you safely display <code>&lt;</code> without starting a tag?</li>
                        <li>What does <code>&amp;nbsp;</code> produce on a page?</li>
                    </ul>
                </div>`,
            starterCode: `<p>The formula is: 5 &lt; 10 &amp;&amp; 10 &gt; 3</p>
<p>Price: &euro;29.99</p>
<p>Copyright &copy; 2026 NEXUS Academy</p>
<p>HTML &amp; CSS are best friends.</p>`,
            xp: 15,
            quiz: [
                { q: "What character begins every HTML entity?", options: ["#", "%", "&", "$"], a: 2 },
                { q: "How do you display a less-than sign < safely?", options: ["&less;", "&lt;", "<sign>", "&#60;"], a: 1 },
                { q: "What does &amp;nbsp; produce?", options: ["A new line", "A tab", "A non-breaking space", "Nothing"], a: 2 },
                { q: "What is the entity for the copyright symbol ©?", options: ["&copy;", "&cr;", "&c;", "&copyright;"], a: 0 },
                { q: "Which symbol must end every HTML entity?", options: [":", ".", ";", "!"], a: 2 }
            ],
            dragDrop: ["&", "entity name", ";", "? renders as character"]
        },
        {
            id: "i5", title: "13. Meta Tags & SEO Basics",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Meta tags are invisible to site visitors but they control how your page appears in Google search results, social media link previews, and how the page renders on mobile. Getting them right is one of the easiest wins for any website.</p>
                </div>

                <h3>What Are Meta Tags?</h3>
                <p><strong>Meta tags</strong> live inside <code>&lt;head&gt;</code> and provide information <em>about</em> the page to browsers and search engines — they are invisible to the user but critical for how your site ranks and behaves.</p>
                <h4>Essential Meta Tags</h4>
                <ul>
                    <li><code>&lt;meta charset="UTF-8"&gt;</code> — defines character encoding. UTF-8 supports all world languages. Always include this first.</li>
                    <li><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code> — makes the page mobile-responsive.</li>
                    <li><code>&lt;meta name="description" content="..."&gt;</code> — the snippet shown in Google search results (keep under 160 chars).</li>
                    <li><code>&lt;meta name="keywords" content="..."&gt;</code> — keywords hint (mostly ignored by modern Google).</li>
                    <li><code>&lt;meta name="author" content="..."&gt;</code> — documents who made the page.</li>
                </ul>
                <h4>Open Graph (Social Sharing)</h4>
                <p>When someone shares your page on Facebook, Twitter, or Discord, these tags control the preview card:</p>
                <pre>&lt;meta property="og:title"       content="NEXUS Academy"&gt;
&lt;meta property="og:description" content="Learn HTML for free"&gt;
&lt;meta property="og:image"       content="preview.png"&gt;</pre>
                <h3 class="analogy-title">Analogy: The Book's Back Cover ðŸ“—</h3>
                <p>Nobody reads meta tags directly — but search engines and social networks do. They're the back cover blurb that makes people click.</p>
                <div class="fact-box">
                    <h4>ðŸ“Œ SEO Impact</h4>
                    <p>A well-written <code>description</code> meta tag can increase click-through rates from search results by up to 30%.</p>
                </div>
                <div class="key-takeaways">
                    <h4>ðŸš€ Key Takeaways</h4>
                    <ul>
                        <li>Meta tags provide instructions to search engines and browsers but stay invisible to users.</li>
                        <li>The <code>viewport</code> tag is mandatory for mobile-friendly websites.</li>
                        <li>Social sharing is controlled by Open Graph (<code>og:</code>) tags.</li>
                    </ul>
                </div>

                <div class="common-mistakes">
                    <h4>⚠️ Common Meta Mistakes</h4>
                    <ul>
                        <li>Forgetting the <code>viewport</code> tag, making your site tiny and unreadable on smartphones.</li>
                        <li>Writing meta descriptions longer than 160 characters, which Google will just truncate.</li>
                        <li>Using the old "keywords" meta tag, which modern search engines mostly ignore.</li>
                    </ul>
                </div>

                <div class="a11y-seo-tip">
                    <h4>ðŸ’¡ Accessibility & SEO Tip</h4>
                    <p><strong>SEO:</strong> A unique, compelling meta description can significantly improve your click-through rate (CTR). <strong>A11y:</strong> Semantic titles and descriptions help screen reader users understand what the page is about before they dive in.</p>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Which meta tag makes your page mobile-responsive?</li>
                        <li>What is the recommended max length for a <code>description</code> meta tag?</li>
                        <li>What do Open Graph tags control?</li>
                    </ul>
                </div>`,
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Learn HTML from scratch with NEXUS Academy">
  <meta name="author" content="NEXUS Team">
  <meta property="og:title" content="NEXUS Academy">
  <meta property="og:image" content="preview.png">
  <title>NEXUS Academy</title>
</head>
<body>
  <h1>SEO-optimised page!</h1>
</body>
</html>`,
            xp: 15,
            quiz: [
                { q: "Where do meta tags go?", options: ["<body>", "<header>", "<head>", "<footer>"], a: 2 },
                { q: "Which meta tag ensures mobile responsiveness?", options: ["charset", "viewport", "description", "author"], a: 1 },
                { q: "What is the recommended max length for a meta description?", options: ["80 chars", "160 chars", "300 chars", "No limit"], a: 1 },
                { q: "Which meta property controls the image shown when sharing on social media?", options: ["og:title", "og:url", "og:image", "og:share"], a: 2 },
                { q: "What does UTF-8 define?", options: ["Page layout", "Character encoding", "Mobile width", "Social preview"], a: 1 }
            ],
            dragDrop: ["<head>", "<meta charset='UTF-8'>", "<meta name='viewport' ...>", "<meta name='description' ...>", "<title>Page Title</title>", "</head>"]
        },
        {
            id: "i6", title: "14. Web Accessibility (A11y)",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>About 1 in 4 adults has a disability that affects how they use the web. Inaccessible websites exclude them — and in many countries, WCAG compliance is <em>legally required</em>. The great news: semantic HTML gets you 80% of accessibility for free.</p>
                </div>

                <h3>What Is Accessibility?</h3>
                <p><strong>Web accessibility (a11y)</strong> means designing websites so that <em>everyone</em> can use them — including people with visual, motor, auditory, or cognitive disabilities. Around <strong>1 in 4 people</strong> in the US lives with some disability.</p>
                <h4>Core Principles (WCAG)</h4>
                <ul>
                    <li><strong>Perceivable</strong> — information must be presentable to all senses (e.g., alt text for images).</li>
                    <li><strong>Operable</strong> — all UI must be keyboard navigable (no mouse required).</li>
                    <li><strong>Understandable</strong> — content and controls must be predictable and clear.</li>
                    <li><strong>Robust</strong> — must work with assistive technologies like screen readers.</li>
                </ul>
                <h4>Practical A11y Techniques</h4>
                <ul>
                    <li>Use <code>&lt;button&gt;</code> for buttons, not <code>&lt;div onclick&gt;</code> — native elements have keyboard support built-in.</li>
                    <li>Add <code>alt="description"</code> to every <code>&lt;img&gt;</code>.</li>
                    <li>Use <code>&lt;label for="id"&gt;</code> to link form labels to inputs.</li>
                    <li>Use <code>aria-label</code> for icons that have no visible text: <code>&lt;button aria-label="Close"&gt;|✕&lt;/button&gt;</code>.</li>
                    <li>Use <code>lang="en"</code> on <code>&lt;html&gt;</code> so screen readers use the correct language.</li>
                    <li>Maintain <strong>colour contrast</strong> ratio |≥ 4.5:1 for normal text.</li>
                </ul>
                <h3 class="analogy-title">Analogy: A Kerb Cut ðŸ›ž</h3>
                <p>Kerb cuts (ramps at crossings) were designed for wheelchairs but also help cyclists, prams, and delivery carts. Accessible HTML is like that — improvements for disabled users benefit everyone.</p>
                <div class="warn-box">
                    <h4>⚠️ Legal Requirement</h4>
                    <p>Many countries require WCAG 2.1 AA compliance by law. Inaccessible sites have faced lawsuits and fines.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What does WCAG stand for, and what are its 4 principles?</li>
                        <li>Why use <code>&lt;button&gt;</code> instead of <code>&lt;div onclick&gt;</code>?</li>
                        <li>What attribute links an icon-only button to its purpose for screen readers?</li>
                    </ul>
                </div>`,
            starterCode: `<!-- Accessible Form Example -->
<form>
  <label for="name">Full Name:</label>
  <input id="name" type="text" name="name" placeholder="John Doe">

  <label for="email">Email:</label>
  <input id="email" type="email" name="email">

  <button type="submit" aria-label="Submit contact form">
    Submit
  </button>
</form>

<!-- Icon button with aria-label -->
<button aria-label="Close menu">|✕</button>`,
            xp: 20,
            quiz: [
                { q: "What does 'a11y' stand for?", options: ["HTML version 11", "Accessibility (11 letters omitted)", "Algorithm", "Attribute"], a: 1 },
                { q: "Which WCAG principle says all UI must be keyboard navigable?", options: ["Perceivable", "Operable", "Understandable", "Robust"], a: 1 },
                { q: "Why use <button> instead of <div onclick>?", options: ["Buttons look better", "Built-in keyboard and screen reader support", "Divs cannot have clicks", "Buttons load faster"], a: 1 },
                { q: "What attribute connects a <label> to its <input>?", options: ["name", "id", "for", "link"], a: 2 },
                { q: "What ratio is the minimum colour contrast for normal text (WCAG AA)?", options: ["2:1", "3:1", "4.5:1", "7:1"], a: 2 }
            ],
            dragDrop: ["<html lang='en'>", "<label for='email'>", "<input id='email'>", "<button aria-label='...'>", "</button>"]
        },
        {
            id: "i7", title: "15. Data Attributes",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Data attributes let you store custom information on HTML elements and read it instantly from JavaScript — without polluting class lists, using hidden inputs, or making extra server requests. They are the backbone of interactive UI components like tooltips, tabs, and drag-and-drop systems.</p>
                </div>

                <h3>Custom Data with data-*</h3>
                <p>HTML5 introduced <strong>data attributes</strong>, which let you embed custom, private data directly on any element without using non-standard attributes or cluttering your JavaScript.</p>
                <p>Any attribute beginning with <code>data-</code> followed by at least one character is valid.</p>
                <pre>&lt;li data-user-id="42" data-role="admin"&gt;Alice&lt;/li&gt;</pre>
                <h4>Reading Data in JavaScript</h4>
                <p>Access via the <code>.dataset</code> property. Hyphenated names become camelCase:</p>
                <pre>const li = document.querySelector('li');
console.log(li.dataset.userId); // "42"  (data-user-id ? userId)
console.log(li.dataset.role);   // "admin"</pre>
                <h4>Writing Data in JavaScript</h4>
                <pre>li.dataset.role = 'moderator'; // adds/updates data-role</pre>
                <h4>CSS Selectors</h4>
                <p>You can also target data attributes in CSS:</p>
                <pre>li[data-role="admin"] { color: gold; }</pre>
                <h3 class="analogy-title">Analogy: A Museum Tag ðŸ·ï¸</h3>
                <p>Each exhibit has a small tag with info (ID, era, provenance). Data attributes are those tags — extra information invisible to the display but useful to staff (your JS code).</p>
                <div class="fact-box">
                    <h4>ðŸ“Œ When to Use</h4>
                    <p>Use data attributes for configuration, state, or IDs that your JavaScript or CSS needs, without polluting class names or using hidden inputs.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What prefix do all data attributes start with?</li>
                        <li>How does <code>data-user-id</code> become available in JavaScript?</li>
                        <li>Can you target data attributes with CSS? If so, how?</li>
                    </ul>
                </div>`,
            starterCode: `<ul id="users">
  <li data-id="101" data-role="admin"  data-score="980">Alice</li>
  <li data-id="102" data-role="member" data-score="540">Bob</li>
  <li data-id="103" data-role="guest"  data-score="120">Charlie</li>
</ul>

<script>
  const adminLi = document.querySelector('[data-role="admin"]');
  console.log('Admin ID:', adminLi.dataset.id);    // "101"
  console.log('Score:',    adminLi.dataset.score); // "980"
</script>`,
            xp: 15,
            quiz: [
                { q: "What prefix marks a data attribute?", options: ["custom-", "user-", "data-", "attr-"], a: 2 },
                { q: "How do you read data-user-id in JavaScript?", options: ["el.getAttribute('user-id')", "el.dataset.userId", "el.data.user_id", "el.userID"], a: 1 },
                { q: "Which CSS selector targets elements with data-role='admin'?", options: ["[role=admin]", ".admin", "[data-role='admin']", "#admin"], a: 2 },
                { q: "data-my-value becomes which JS property?", options: ["data.myValue", "dataset.my-value", "dataset.myValue", "dataset['my_value']"], a: 2 }
            ],
            dragDrop: ["<li", "data-id='101'", "data-role='admin'", ">Alice</li>"]
        },
        {
            id: "i8", title: "16. HTML Best Practices",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Professional developers don't just write code that works — they write code that a team can <em>read, maintain, and extend</em> for years. Clean HTML practices are the difference between a polished portfolio and code that embarrasses you in a job interview.</p>
                </div>

                <h3>Writing Clean, Professional HTML</h3>
                <p>Quality HTML is predictable, readable, and maintainable. Here are the standards used by professional teams at Google, Mozilla, and beyond.</p>
                <h4>1. Always Use Lowercase Tag and Attribute Names</h4>
                <pre>&lt;!-- ✅ Correct --&gt;   &lt;div class="box"&gt;
&lt;!-- ❌ Avoid  --&gt;   &lt;DIV CLASS="BOX"&gt;</pre>
                <h4>2. Always Quote Attribute Values</h4>
                <pre>&lt;!-- ✅ --&gt; &lt;img src="cat.jpg" alt="Cat"&gt;
&lt;!-- ❌ --&gt; &lt;img src=cat.jpg alt=Cat&gt;</pre>
                <h4>3. Close All Tags</h4>
                <p>Even though browsers are forgiving, always close every element:</p>
                <pre>&lt;p&gt;First.&lt;/p&gt;  &lt;p&gt;Second.&lt;/p&gt;  &lt;!-- ✅ --&gt;</pre>
                <h4>4. Add alt to Every Image</h4>
                <pre>&lt;img src="logo.png" alt="NEXUS logo"&gt;</pre>
                <h4>5. Use Semantic Elements</h4>
                <p>Don't use <code>&lt;div&gt;</code> for everything. Use <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;footer&gt;</code>, <code>&lt;nav&gt;</code> correctly.</p>
                <h4>6. Indent Consistently with 2 or 4 Spaces</h4>
                <p>Consistent indentation reveals the DOM tree and helps spot unclosed tags instantly.</p>
                <h4>7. Keep Separation of Concerns</h4>
                <p>HTML = structure, CSS = style, JS = behaviour. Never use <code>style=""</code> inline for large blocks, and avoid inline event handlers like <code>onclick=""</code> in production.</p>
                <h3 class="analogy-title">Analogy: The Surgical Theatre ðŸ¥</h3>
                <p>Surgeons follow strict procedures — not because creativity is banned, but because consistency saves lives. Clean HTML conventions prevent bugs that cost hours to debug.</p>
                <div class="warn-box">
                    <h4>⚠️ Validate Your HTML</h4>
                    <p>Use the W3C Markup Validator at <em>validator.w3.org</em> to catch hidden errors before shipping.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Should tag names be uppercase or lowercase? Why?</li>
                        <li>What does "separation of concerns" mean for HTML, CSS, and JS?</li>
                        <li>Which online tool can catch HTML errors before you ship?</li>
                    </ul>
                </div>`,
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Best Practice Demo</title>
</head>
<body>
  <header>
    <h1>NEXUS Academy</h1>
    <nav>
      <a href="/courses">Courses</a>
      <a href="/about">About</a>
    </nav>
  </header>
  <main>
    <article>
      <h2>Why Code Quality Matters</h2>
      <p>Clean code is easy to read, easy to fix, and easy to extend.</p>
      <img src="quality.jpg" alt="Code quality illustration">
    </article>
  </main>
  <footer>
    <p>&copy; 2026 NEXUS Academy</p>
  </footer>
</body>
</html>`,
            xp: 15,
            quiz: [
                { q: "What casing should tag and attribute names use?", options: ["UPPERCASE", "CamelCase", "lowercase", "snake_case"], a: 2 },
                { q: "Are quotes around attribute values required?", options: ["No, browsers handle it", "Only for class", "Yes, always", "Only in XHTML"], a: 2 },
                { q: "Which tool validates your HTML for spec errors?", options: ["JSHint", "W3C Validator", "ESLint", "DevTools"], a: 1 },
                { q: "What does 'separation of concerns' mean in web dev?", options: ["Separate HTML files per team", "HTML for structure, CSS for style, JS for behavior", "One file per feature", "Using namespaces"], a: 1 }
            ]
        },
        {
            id: "i9", title: "17. Responsive Viewport & Mobile-First",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Over 60% of all web traffic comes from mobile devices. Without the viewport meta tag, your beautifully designed page will appear zoomed out and tiny on a phone screen — making it unusable. This single line of HTML fixes that.</p>
                </div>

                <h3>What Is the Viewport?</h3>
                <p>The <strong>viewport</strong> is the visible area of a web page in the browser window. On desktop it is wide; on a phone it is narrow. Without the viewport meta tag, mobile browsers pretend to be desktop browsers (usually 980px wide) and then zoom out — making text tiny.</p>
                <h4>The Essential Viewport Tag</h4>
                <pre>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</pre>
                <ul>
                    <li><code>width=device-width</code> — sets the page width to the device's screen width.</li>
                    <li><code>initial-scale=1.0</code> — sets the default zoom to 100%.</li>
                </ul>
                <h4>Mobile-First Design Philosophy</h4>
                <p>The <strong>mobile-first</strong> approach means designing for the smallest screen first, then adding complexity for larger screens via CSS <code>@media</code> queries. This results in:</p>
                <ul>
                    <li>Faster load times (less CSS downloaded on mobile)</li>
                    <li>Cleaner HTML structure</li>
                    <li>Better performance scores (Core Web Vitals)</li>
                </ul>
                <h4>Responsive Images</h4>
                <pre>&lt;img src="photo.jpg" alt="..." style="max-width:100%"&gt;</pre>
                <p>The <code>max-width:100%</code> rule makes an image never overflow its container on any screen size.</p>
                <h3 class="analogy-title">Analogy: A Folding Table 🪑</h3>
                <p>A folding table adjusts its size to fit the space. Responsive design is your webpage doing the same — automatically resizing to fit any device.</p>
                <div class="fact-box">
                    <h4>ðŸ“Œ Mobile Traffic</h4>
                    <p>Over 60% of global web traffic comes from mobile devices (Statista 2024). Skipping the viewport tag is skipping more than half your users.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What does <code>width=device-width</code> tell the browser to do?</li>
                        <li>What happens to a page WITHOUT the viewport meta tag on mobile?</li>
                        <li>What CSS rule makes an image fit any screen without overflowing?</li>
                    </ul>
                </div>`,
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mobile-First Page</title>
  <style>
    body { font-family: sans-serif; padding: 1rem; }
    img  { max-width: 100%; height: auto; }
    h1   { font-size: 1.5rem; }
    @media (min-width: 768px) {
      h1 { font-size: 2.5rem; }
    }
  </style>
</head>
<body>
  <h1>Responsive Layout Demo</h1>
  <img src="https://picsum.photos/800/400" alt="Sample landscape">
  <p>Resize the browser and watch me adapt!</p>
</body>
</html>`,
            xp: 15,
            quiz: [
                { q: "What does width=device-width do in the viewport meta tag?", options: ["Sets font size", "Locks the viewport to the device screen width", "Adds padding", "Zooms in"], a: 1 },
                { q: "What percentage of web traffic comes from mobile (approx. 2024)?", options: ["20%", "40%", "60%+", "90%"], a: 2 },
                { q: "What CSS approach designs for small screens first?", options: ["Desktop-first", "Mobile-last", "Mobile-first", "Adaptive design"], a: 2 },
                { q: "Which CSS rule stops an image from overflowing its container?", options: ["width:auto", "max-width:100%", "overflow:hidden", "display:block"], a: 1 }
            ],
            dragDrop: ["<head>", "<meta charset='UTF-8'>", "<meta name='viewport' content='width=device-width, initial-scale=1.0'>", "<title>My Site</title>", "</head>"]
        },
        {
            id: "i10", title: "18. Mini-Project: Static Web Page",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Employers don't just want to see that you <em>know</em> HTML — they want to see that you can <em>build</em> with it. A real project in your portfolio proves you can combine all the concepts into something working and meaningful. This Mini-Project is your chance to do exactly that.</p>
                </div>

                <h3>Putting It All Together</h3>
                <p>You have now learned the building blocks of the web. This project challenges you to build a <strong>complete, real-world static webpage</strong> using every concept from Beginner and Intermediate levels.</p>
                <h4>Project Requirements Checklist</h4>
                <ul>
                    <li>✓ Correct DOCTYPE and HTML structure</li>
                    <li>✓ Viewport meta tag for mobile support</li>
                    <li>✓ Description meta tag for SEO</li>
                    <li>✓ Semantic elements: &lt;header&gt;, &lt;main&gt;, &lt;nav&gt;, &lt;article&gt;, &lt;footer&gt;</li>
                    <li>✓ At least one heading hierarchy (h1 → h2 → h3)</li>
                    <li>✓ A paragraph of real content (not "Lorem ipsum")</li>
                    <li>✓ An image with an alt attribute</li>
                    <li>✓ An anchor link (internal and external)</li>
                    <li>✓ An ordered or unordered list</li>
                    <li>✓ A contact form with at least 3 fields</li>
                    <li>✓ A data-* attribute on at least one element</li>
                    <li>✓ At least one HTML entity (&copy;, &amp;, etc.)</li>
                </ul>
                <h4>Topic Ideas</h4>
                <p>Choose a topic you are passionate about: a fan page, a recipe site, a portfolio, a local business, a game wiki — anything real world.</p>
                <h3 class="analogy-title">Analogy: The Final Exam ðŸŽ“</h3>
                <p>Each lesson was one ingredient. This project is the dish you cook with all of them. The code editor to the right is your kitchen — go build something you're proud of!</p>
                <div class="fact-box">
                    <h4>ðŸ“Œ Pro Tip</h4>
                    <p>Real projects are the fastest way to cement skills. After this, upload your page to GitHub Pages (free hosting) and share it!</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt This Project</h4>
                    <ul>
                        <li>Plan your page structure on paper first — identify which semantic elements you'll need.</li>
                        <li>Walk through the checklist item-by-item as you build, not after.</li>
                        <li>Validate your finished HTML at <strong>validator.w3.org</strong> before submitting.</li>
                    </ul>
                </div>`,
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="My fan page about space exploration">
  <title>Space Explorer Fan Page</title>
</head>
<body>

  <header>
    <h1>ðŸš€ Space Explorer</h1>
    <nav>
      <a href="#about">About</a> |
      <a href="#missions">Missions</a> |
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <article id="about">
      <h2>About Space Exploration</h2>
      <p>Humanity has always looked to the stars...</p>
      <img src="https://picsum.photos/400/200" alt="Night sky with stars">
    </article>

    <section id="missions">
      <h2>Top Missions</h2>
      <ol>
        <li data-year="1969">Apollo 11 — Moon Landing</li>
        <li data-year="1977">Voyager 1 — Deep Space</li>
        <li data-year="2021">James Webb Telescope</li>
      </ol>
    </section>

    <section id="contact">
      <h2>Contact Us</h2>
      <form>
        <label for="name">Name:</label>
        <input id="name" type="text" name="name" required><br>
        <label for="email">Email:</label>
        <input id="email" type="email" name="email" required><br>
        <label for="msg">Message:</label><br>
        <textarea id="msg" name="message" rows="4"></textarea><br>
        <button type="submit">Send &rarr;</button>
      </form>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Space Explorer &mdash; Built with pure HTML ðŸ’™</p>
  </footer>

</body>
</html>`,
            xp: 40,
            quiz: [
                { q: "Which element wraps the main, unique content of the page?", options: ["<div>", "<main>", "<body>", "<content>"], a: 1 },
                { q: "Which attribute makes form fields mandatory to fill?", options: ["mandatory", "validate", "required", "needs"], a: 2 },
                { q: "Where should <nav> typically live?", options: ["<footer>", "<main>", "<header> or at top of <body>", "<aside>"], a: 2 }
            ]
        }

    ],
    advanced: [
        {
            id: "a1", title: "19. Advanced Forms & Validation",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Forms are the front door for all user data. Built-in HTML5 validation stops malformed input <em>before it leaves the browser</em> — no JavaScript needed. Mastering these techniques means faster, safer, and more user-friendly forms on every project you ever build.</p>
                </div>

                <h3>Client-Side Form Validation</h3>
                <p>HTML5 introduced native browser validation so you can catch user errors <em>before</em> the data is ever sent to your server — saving both resources and frustration.</p>
                <h4>Required Fields</h4>
                <p>Add <code>required</code> to any input to make it mandatory. The form won't submit until the field has a value.</p>
                <h4>Type Validation</h4>
                <ul>
                    <li><code>type="email"</code> — enforces format user@domain.com</li>
                    <li><code>type="url"</code> — enforces https://... format</li>
                    <li><code>type="number" min="1" max="100"</code> — numeric range</li>
                    <li><code>type="date"</code> — date picker</li>
                    <li><code>type="password"</code> — masks characters</li>
                    <li><code>type="tel"</code> — telephone keyboard on mobile</li>
                    <li><code>type="range"</code> — slider from min to max</li>
                    <li><code>type="color"</code> — colour picker</li>
                </ul>
                <h4>Pattern Attribute (Regex)</h4>
                <p>Use <code>pattern</code> with a regular expression for custom validation rules:</p>
                <pre>&lt;input type="text" pattern="[A-Z]{3}[0-9]{4}"
       title="3 uppercase letters then 4 digits"&gt;</pre>
                <h4>Fieldset & Legend for Grouping</h4>
                <pre>&lt;fieldset&gt;
  &lt;legend&gt;Personal Info&lt;/legend&gt;
  &lt;input type="text" name="name"&gt;
&lt;/fieldset&gt;</pre>
                <h3 class="analogy-title">Analogy: The Bouncer ðŸšª</h3>
                <p>Client-side validation is the bouncer at the door. It stops obviously bad data before it even touches the server. (But always validate server-side too — a determined user can bypass HTML validation.)</p>
                <div class="warn-box">
                    <h4>⚠️ Never Trust Client-Side Alone</h4>
                    <p>HTML validation can be bypassed by anyone using browser DevTools or cURL. Always <strong>re-validate on the server</strong> for security.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What does the <code>required</code> attribute do on a form input?</li>
                        <li>Why can't you rely on HTML validation alone for security?</li>
                        <li>What attribute accepts a regex pattern for custom input validation?</li>
                    </ul>
                </div>`,
            starterCode: `<form novalidate id="reg-form">
  <fieldset>
    <legend>Create Account</legend>

    <label for="uname">Username (letters only, 3–12 chars):</label>
    <input id="uname" type="text" name="username"
           pattern="[a-zA-Z]{3,12}" required
           title="3–12 letters only"><br>

    <label for="email">Email:</label>
    <input id="email" type="email" name="email" required><br>

    <label for="age">Age (18–99):</label>
    <input id="age" type="number" name="age" min="18" max="99" required><br>

    <label for="dob">Date of Birth:</label>
    <input id="dob" type="date" name="dob"><br>

    <label for="vol">Notification Volume:</label>
    <input id="vol" type="range" name="volume" min="0" max="10" value="5"><br>

    <label for="fav">Favourite Colour:</label>
    <input id="fav" type="color" name="favcolor" value="#6366f1"><br>

    <button type="submit">Register</button>
  </fieldset>
</form>`,
            xp: 30,
            quiz: [
                { q: "Which attribute makes an input field mandatory?", options: ["validate", "important", "required", "mandatory"], a: 2 },
                { q: "What input type shows a date picker?", options: ["type='calendar'", "type='date'", "type='datetime'", "type='picker'"], a: 1 },
                { q: "What does the 'pattern' attribute accept?", options: ["A CSS class", "A regular expression", "An ID", "A URL"], a: 1 },
                { q: "Which element groups related form controls with a visible border?", options: ["<group>", "<section>", "<fieldset>", "<div>"], a: 2 },
                { q: "Can client-side HTML validation be bypassed?", options: ["No, it's enforced by the browser", "Only by pros", "Yes — always validate server-side too", "Only on mobile"], a: 2 }
            ],
            dragDrop: ["<form>", "<fieldset>", "<legend>Account</legend>", "<input type='email' required>", "<button type='submit'>", "</fieldset>", "</form>"]
        },
        {
            id: "a2", title: "20. Advanced Tables",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Tables look simple but semantically rich tables are a mark of professional HTML. Screen readers read them row by row — if your table has no proper header associations, a blind user hears a stream of numbers with no context. Getting this right makes data accessible to everyone.</p>
                </div>

                <h3>Beyond Basic Tables</h3>
                <p>Professional tables use semantics and spanning to present complex data clearly. The browser and screen readers rely on this structure.</p>
                <h4>Semantic Table Sections</h4>
                <ul>
                    <li><code>&lt;thead&gt;</code> — groups header rows (bold, sticky in some CSS)</li>
                    <li><code>&lt;tbody&gt;</code> — groups data rows (the main content)</li>
                    <li><code>&lt;tfoot&gt;</code> — groups footer rows (totals, summaries)</li>
                    <li><code>&lt;caption&gt;</code> — provides a title/description for the table (good for accessibility)</li>
                </ul>
                <h4>Spanning Cells</h4>
                <ul>
                    <li><code>colspan="2"</code> — a cell spans 2 <strong>columns</strong></li>
                    <li><code>rowspan="3"</code> — a cell spans 3 <strong>rows</strong></li>
                </ul>
                <pre>&lt;th colspan="2"&gt;Full Name&lt;/th&gt;
&lt;td rowspan="2"&gt;Both rows&lt;/td&gt;</pre>
                <h4>scope Attribute for Accessibility</h4>
                <p>The <code>scope</code> attribute tells screen readers whether a <code>&lt;th&gt;</code> is a column or row header:</p>
                <pre>&lt;th scope="col"&gt;Name&lt;/th&gt;
&lt;th scope="row"&gt;Total&lt;/th&gt;</pre>
                <h3 class="analogy-title">Analogy: The Spreadsheet 📊</h3>
                <p>Think of thead as the frozen top row, tfoot as the totals row, tbody as the data. colspan and rowspan are like Excel's "Merge Cells" feature.</p>
                <div class="fact-box">
                    <h4>ðŸ“Œ Tables Are for Data, Not Layout</h4>
                    <p>Never use tables to position page elements. Tables are for <em>tabular data only</em>. Use CSS Grid or Flexbox for layout.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What is the correct order of semantic table sections inside <code>&lt;table&gt;</code>?</li>
                        <li>What does <code>colspan="3"</code> do to a cell?</li>
                        <li>Why is the <code>scope</code> attribute on <code>&lt;th&gt;</code> important for accessibility?</li>
                    </ul>
                </div>`,
            starterCode: `<table border="1" style="border-collapse:collapse; width:100%">
  <caption>Q1 2026 Sales Report</caption>
  <thead>
    <tr>
      <th scope="col" rowspan="2">Product</th>
      <th scope="col" colspan="3">Monthly Sales</th>
    </tr>
    <tr>
      <th scope="col">Jan</th>
      <th scope="col">Feb</th>
      <th scope="col">Mar</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Widget A</td><td>120</td><td>98</td><td>145</td>
    </tr>
    <tr>
      <td>Widget B</td><td>60</td><td>82</td><td>77</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>180</td><td>180</td><td>222</td>
    </tr>
  </tfoot>
</table>`,
            xp: 25,
            quiz: [
                { q: "Which element provides a table title for accessibility?", options: ["<title>", "<caption>", "<label>", "<summary>"], a: 1 },
                { q: "Which attribute makes a cell span 3 columns?", options: ["rowspan='3'", "colspan='3'", "span='3'", "width='3'"], a: 1 },
                { q: "What is <tfoot> used for?", options: ["Page footer", "Table summary/totals row", "First row of table", "Table formatting"], a: 1 },
                { q: "What value of 'scope' indicates a column header?", options: ["row", "col", "header", "column"], a: 1 }
            ],
            dragDrop: ["<table>", "<caption>Title</caption>", "<thead>", "<tbody>", "<tfoot>", "</table>"]
        },
        {
            id: "a3", title: "21. iFrames & Embedding Content",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>iFrames power some of the most common web integrations — YouTube videos, Google Maps, live demos, and payment widgets are all embedded via iFrame. Understanding their security model lets you use them safely without exposing your users to risk.</p>
                </div>

                <h3>What Is an iFrame?</h3>
                <p>An <strong>iFrame</strong> (inline frame) embeds an entirely separate HTML document inside your page. It creates a sandboxed window-within-a-window — the embedded content has its own DOM, CSS, and JS context.</p>
                <h4>Basic Syntax</h4>
                <pre>&lt;iframe
  src="https://example.com"
  width="600"
  height="400"
  title="Example site"
  loading="lazy"&gt;
&lt;/iframe&gt;</pre>
                <h4>Key Attributes</h4>
                <ul>
                    <li><code>src</code> — URL to embed</li>
                    <li><code>title</code> — required for accessibility (screen readers)</li>
                    <li><code>loading="lazy"</code> — defers loading until the frame is near the viewport (performance)</li>
                    <li><code>sandbox</code> — restricts what the embedded content can do:
                        <ul>
                            <li><code>allow-scripts</code> — permits JS execution</li>
                            <li><code>allow-forms</code> — permits form submission</li>
                            <li><code>allow-same-origin</code> — permits cookie/localStorage access</li>
                        </ul>
                    </li>
                    <li><code>allow="fullscreen"</code> — lets video go fullscreen (YouTube embeds need this)</li>
                </ul>
                <h4>Common Embeds</h4>
                <ul>
                    <li>YouTube: copy the "Embed" code from Share → Embed</li>
                    <li>Google Maps: Share → Embed a Map</li>
                    <li>Figma, CodePen, Replit all support iFrame embeds</li>
                </ul>
                <h3 class="analogy-title">Analogy: A TV-within-a-TV ðŸ“º</h3>
                <p>An iFrame is like a smaller television screen embedded inside a larger one, each with its own channel. They're separate — but visible together.</p>
                <div class="warn-box">
                    <h4>⚠️ Security: X-Frame-Options</h4>
                    <p>Many sites (Google, Facebook) set <code>X-Frame-Options: DENY</code> in their HTTP headers, meaning they refuse to be embedded in iFrames. This prevents clickjacking attacks.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What does the <code>sandbox</code> attribute do to an embedded iframe?</li>
                        <li>Why is <code>title</code> required on every <code>&lt;iframe&gt;</code>?</li>
                        <li>What HTTP header prevents a site from being embedded in an iframe?</li>
                    </ul>
                </div>`,
            starterCode: `<h2>Embedded Map</h2>
<iframe
  src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1276%2C51.5074%2C-0.1176%2C51.5154"
  width="100%"
  height="350"
  title="OpenStreetMap of London"
  loading="lazy">
</iframe>

<h2>Sandboxed Demo</h2>
<iframe
  srcdoc="<h1 style='color:purple'>Hello from inside!</h1><p>I am sandboxed.</p>"
  width="100%"
  height="120"
  sandbox
  title="Sandboxed content demo">
</iframe>`,
            xp: 20,
            quiz: [
                { q: "What does the 'sandbox' attribute on an iframe do?", options: ["Makes it invisible", "Restricts what the embedded content can do", "Forces HTTPS", "Makes it responsive"], a: 1 },
                { q: "Why is the 'title' attribute required on an iframe?", options: ["SEO", "Styling", "Screen reader accessibility", "Lazy loading"], a: 2 },
                { q: "What does loading='lazy' do on an iframe?", options: ["Slows it down", "Defers loading until near viewport", "Disables caching", "Forces reload"], a: 1 },
                { q: "Why do many major websites not appear in iframes?", options: ["They're too slow", "X-Frame-Options: DENY prevents clickjacking", "iframes block HTTPS", "CSS incompatibility"], a: 1 }
            ],
            dragDrop: ["<iframe", "src='https://...'", "title='Description'", "loading='lazy'", "sandbox", "></iframe>"]
        },
        {
            id: "a4", title: "22. HTML APIs — Geolocation, Storage & Canvas",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>HTML5 unlocked the device hardware — GPS, persistent storage, and a 2D drawing surface — all accessible from a browser tab. These APIs are how modern web apps replace native apps for maps, games, and settings without needing a download.</p>
                </div>

                <h3>HTML5 Browser APIs</h3>
                <p>HTML5 brought powerful APIs that JavaScript can call to access device hardware and browser features — directly, without plugins.</p>
                <h4>1. Geolocation API</h4>
                <p>Asks the user's permission to read their GPS coordinates:</p>
                <pre>navigator.geolocation.getCurrentPosition(pos => {
  console.log(pos.coords.latitude, pos.coords.longitude);
});</pre>
                <div class="fact-box">
                    <h4>ðŸ“Œ Always Requires User Permission</h4>
                    <p>Browsers always show a permission dialog before sharing location. You cannot bypass this.</p>
                </div>
                <h4>2. Web Storage API</h4>
                <p>Two types: <code>localStorage</code> (persists after tab closes) and <code>sessionStorage</code> (cleared on tab close):</p>
                <pre>localStorage.setItem('theme', 'dark');
const theme = localStorage.getItem('theme');  // 'dark'
localStorage.removeItem('theme');</pre>
                <h4>3. Canvas API</h4>
                <p>The <code>&lt;canvas&gt;</code> element provides a drawable surface for 2D (and WebGL 3D) graphics via JavaScript:</p>
                <pre>&lt;canvas id="myCanvas" width="400" height="200"&gt;&lt;/canvas&gt;

const ctx = document.getElementById('myCanvas').getContext('2d');
ctx.fillStyle = '#6366f1';
ctx.fillRect(10, 10, 150, 80);</pre>
                <h3 class="analogy-title">Analogy: The Smartphone's Toolbox ðŸ”§</h3>
                <p>These APIs are like unlocking the hardware toolbox of the user's device — GPS module, memory chips, and drawing hardware — through the browser window.</p>
                <div class="warn-box">
                    <h4>⚠️ HTTPS Required</h4>
                    <p>Geolocation and many modern APIs only work on secure HTTPS connections, not plain HTTP.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>Which API reads the device's physical location coordinates?</li>
                        <li>What is the difference between <code>localStorage</code> and <code>sessionStorage</code>?</li>
                        <li>What method must you call before drawing anything on a <code>&lt;canvas&gt;</code>?</li>
                    </ul>
                </div>`,
            starterCode: `<!-- Canvas drawing -->
<canvas id="demo" width="400" height="180"
        style="border:1px solid #444; display:block; margin:1rem 0">
</canvas>

<button onclick="draw()">|▶ Draw on Canvas</button>

<script>
function draw() {
  const ctx = document.getElementById('demo').getContext('2d');
  // Background
  ctx.fillStyle = '#0b1120';
  ctx.fillRect(0, 0, 400, 180);
  // Purple rectangle
  ctx.fillStyle = '#6366f1';
  ctx.fillRect(20, 30, 120, 60);
  // Text
  ctx.fillStyle = '#fff';
  ctx.font = '20px sans-serif';
  ctx.fillText('HTML Canvas!', 160, 70);
}

// LocalStorage demo
localStorage.setItem('visits', (parseInt(localStorage.getItem('visits') || 0) + 1));
console.log('Visit count:', localStorage.getItem('visits'));
</script>`,
            xp: 30,
            quiz: [
                { q: "Which API reads the user's GPS coordinates?", options: ["navigator.storage", "navigator.geolocation", "document.location", "window.gps"], a: 1 },
                { q: "What is the difference between localStorage and sessionStorage?", options: ["localStorage is faster", "sessionStorage persists after tab closes", "localStorage persists after tab closes; sessionStorage does not", "No difference"], a: 2 },
                { q: "What method do you call to get a 2D drawing context from a canvas?", options: ["canvas.draw()", "canvas.getContext('2d')", "canvas.context2d()", "canvas.paint()"], a: 1 },
                { q: "Why do modern browser APIs require HTTPS?", options: ["To speed up the page", "For security — prevents interception of sensitive data", "Because HTTP is deprecated", "To support older browsers"], a: 1 }
            ],
            dragDrop: ["<canvas id='c'>", "const ctx = c.getContext('2d');", "ctx.fillStyle = '#color';", "ctx.fillRect(x, y, w, h);", "ctx.fillText('text', x, y);"]
        },
        {
            id: "a5", title: "23. SVG — Scalable Vector Graphics",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>SVG icons and illustrations are used in virtually every modern website — logos, UI icons, charts, and animations. Unlike PNGs, they render crisply on every display density and can be styled with CSS. Knowing SVG means your icons never pixelate and your graphics always stay fast.</p>
                </div>

                <h3>What Is SVG?</h3>
                <p><strong>SVG</strong> (Scalable Vector Graphics) is an XML-based format for two-dimensional vector graphics. Unlike raster images (PNG, JPEG), SVGs are defined with mathematical shapes, so they <em>scale infinitely</em> without any pixelation.</p>
                <h4>Why Use SVG?</h4>
                <ul>
                    <li>ðŸ” <strong>Resolution-independent</strong> — looks sharp on 4K, Retina, and all screen sizes</li>
                    <li>ðŸ“¦ <strong>Small file size</strong> — simple icons are often under 1 KB</li>
                    <li>ðŸŽ¨ <strong>Styleable with CSS</strong> — change fill, stroke, size via CSS</li>
                    <li>ðŸ”§ <strong>Animatable</strong> — CSS or SMIL animations apply directly</li>
                    <li>ðŸ”Ž <strong>Searchable</strong> — text inside SVG is real text, indexable by search engines</li>
                </ul>
                <h4>Core SVG Shapes</h4>
                <pre>&lt;svg width="200" height="200" xmlns="http://www.w3.org/2000/svg"&gt;
  &lt;rect x="10" y="10" width="80" height="50" fill="#6366f1"/&gt;
  &lt;circle cx="150" cy="50" r="40" fill="#10b981"/&gt;
  &lt;line x1="0" y1="0" x2="200" y2="200" stroke="#f59e0b" stroke-width="3"/&gt;
  &lt;text x="10" y="180" fill="white" font-size="16"&gt;SVG Text!&lt;/text&gt;
&lt;/svg&gt;</pre>
                <h4>Inline SVG vs External</h4>
                <p>Inline SVG (pasted directly in HTML) can be styled and animated with CSS. External <code>&lt;img src="icon.svg"&gt;</code> cannot be styled via CSS.</p>
                <h3 class="analogy-title">Analogy: A Blueprint ðŸ“</h3>
                <p>A raster image is a photograph — fixed resolution. An SVG is a blueprint — instructions for drawing. You can print a blueprint at any size without losing clarity.</p>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What does SVG stand for, and what makes it different from PNG/JPEG?</li>
                        <li>How do you draw a circle in SVG? What attributes does it need?</li>
                        <li>Which type of SVG can be styled with external CSS — inline or external <code>&lt;img&gt;</code>?</li>
                    </ul>
                </div>`,
            starterCode: `<svg width="300" height="200"
     xmlns="http://www.w3.org/2000/svg"
     style="background:#0b1120; border-radius:8px">

  <!-- Rectangle -->
  <rect x="20" y="20" width="80" height="50"
        fill="#6366f1" rx="6"/>

  <!-- Circle -->
  <circle cx="180" cy="50" r="35" fill="#10b981"/>

  <!-- Line -->
  <line x1="0" y1="100" x2="300" y2="100"
        stroke="#f59e0b" stroke-width="2" stroke-dasharray="8,4"/>

  <!-- Triangle (polygon) -->
  <polygon points="130,80 160,130 100,130"
           fill="#ec4899"/>

  <!-- Text -->
  <text x="20" y="175" fill="white"
        font-family="sans-serif" font-size="14">
    Inline SVG ?
  </text>
</svg>`,
            xp: 25,
            quiz: [
                { q: "SVG stands for?", options: ["Styled Vector Graphics", "Scalable Vector Graphics", "Standard Visual Geometry", "Structured Vector Graph"], a: 1 },
                { q: "What is the key advantage of SVG over PNG?", options: ["More colours", "Smaller always", "Resolution-independent — scales without pixelation", "Faster rendering"], a: 2 },
                { q: "Which SVG element draws a circle?", options: ["<round>", "<ellipse>", "<circle>", "<dot>"], a: 2 },
                { q: "Which type of SVG can be styled with external CSS?", options: ["<img src='file.svg'>", "Inline SVG in HTML", "Both equally", "Neither"], a: 1 }
            ],
            dragDrop: ["<svg width='300' height='200'>", "<rect x='10' y='10' .../>", "<circle cx='150' cy='50' r='40'/>", "<text x='10' y='180'>Label</text>", "</svg>"]
        },
        {
            id: "a6", title: "24. Microdata & Structured Data (Schema.org)",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Structured data is invisible to users but extremely powerful for SEO. Google uses Schema.org markup to generate <em>rich results</em> — star ratings, recipe cards, FAQs, and price snippets that appear directly in search results before a user even visits your site. This can increase click-through rates by 20–30%.</p>
                </div>

                <h3>What Is Structured Data?</h3>
                <p><strong>Structured data</strong> uses extra HTML attributes to annotate content with machine-readable meaning. Google, Bing, and other search engines read it to generate <em>rich results</em> (star ratings, event dates, recipe info, FAQs) directly in search results.</p>
                <h4>Two Modern Formats</h4>
                <ul>
                    <li><strong>HTML Microdata</strong> — uses <code>itemscope</code>, <code>itemtype</code>, <code>itemprop</code> attributes inline in your HTML.</li>
                    <li><strong>JSON-LD</strong> (preferred by Google) — structured data in a <code>&lt;script type="application/ld+json"&gt;</code> block, separate from visible content.</li>
                </ul>
                <h4>HTML Microdata Example (Person)</h4>
                <pre>&lt;div itemscope itemtype="https://schema.org/Person"&gt;
  &lt;span itemprop="name"&gt;Ada Lovelace&lt;/span&gt;
  &lt;span itemprop="jobTitle"&gt;Mathematician&lt;/span&gt;
  &lt;a itemprop="url" href="https://..."&gt;Website&lt;/a&gt;
&lt;/div&gt;</pre>
                <h4>JSON-LD Example (Product)</h4>
                <pre>&lt;script type="application/ld+json"&gt;
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "NEXUS Pro Plan",
  "offers": { "@type": "Offer", "price": "29.99", "priceCurrency": "USD" }
}
&lt;/script&gt;</pre>
                <h4>Common Schema.org Types</h4>
                <p>Person, Organization, Product, Article, FAQPage, BreadcrumbList, Event, Recipe, LocalBusiness, Review.</p>
                <h3 class="analogy-title">Analogy: A Nutrition Label ðŸ¥«</h3>
                <p>The food in the can looks the same to you — but the machine-readable nutrition label lets supermarkets categorise it. Structured data is that label for your web content.</p>
                <div class="fact-box">
                    <h4>ðŸ“Œ Business Impact</h4>
                    <p>Pages with Schema.org structured data earn rich results that can increase click-through rates by 20–30% according to Google Search Central case studies.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What attribute marks an element as the container for a Microdata item?</li>
                        <li>Which structured data format does Google officially recommend?</li>
                        <li>What is the benefit of adding Schema.org to a product page?</li>
                    </ul>
                </div>`,
            starterCode: `<!-- Microdata: Article -->
<article itemscope itemtype="https://schema.org/Article">
  <h2 itemprop="headline">HTML5 Is Changing the Web</h2>
  <p>Published by
    <span itemprop="author" itemscope
          itemtype="https://schema.org/Person">
      <span itemprop="name">Alex Kim</span>
    </span>
    on <time itemprop="datePublished" datetime="2026-02-21">
      Feb 21, 2026
    </time>
  </p>
  <p itemprop="description">
    Discover how HTML5 semantic elements and APIs
    are reshaping modern web development.
  </p>
</article>

<!-- JSON-LD: same data, cleaner approach -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "HTML5 Is Changing the Web",
  "author": { "@type": "Person", "name": "Alex Kim" },
  "datePublished": "2026-02-21"
}
</script>`,
            xp: 25,
            quiz: [
                { q: "What attribute marks the container element for Microdata?", options: ["itemtype", "itemprop", "itemscope", "schema"], a: 2 },
                { q: "Which format does Google officially recommend for structured data?", options: ["Microdata", "RDFa", "JSON-LD", "OpenGraph"], a: 2 },
                { q: "What is the benefit of Schema.org structured data?", options: ["Faster page speed", "Rich results in search engine listings", "Smaller file size", "Better CSS rendering"], a: 1 },
                { q: "Where does JSON-LD structured data go in your HTML?", options: ["Inside <body> text", "In a <link> tag", "In a <script type='application/ld+json'>", "In a meta tag"], a: 2 }
            ],
            dragDrop: ["<div itemscope", "itemtype='https://schema.org/Person'>", "<span itemprop='name'>Ada</span>", "<span itemprop='jobTitle'>Dev</span>", "</div>"]
        },
        {
            id: "a7", title: "25. Advanced ARIA & Accessibility Patterns",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>ARIA is what separates good accessibility from great accessibility. When you build custom components like modals, tabs, carousels, or live notifications, native HTML elements don't communicate their state to screen readers. ARIA fills that gap — but only when used correctly.</p>
                </div>

                <h3>Beyond Basic A11y: ARIA</h3>
                <p><strong>ARIA</strong> (Accessible Rich Internet Applications) is a set of HTML attributes that define roles, states, and properties for custom interactive widgets — things the browser doesn't natively understand.</p>
                <p><strong>Rule #1:</strong> Don't use ARIA if a native HTML element works. <code>&lt;button&gt;</code> is always better than <code>&lt;div role="button"&gt;</code>.</p>
                <h4>Core ARIA Attributes</h4>
                <ul>
                    <li><code>role</code> — defines what an element IS (e.g., <code>role="dialog"</code>, <code>role="tablist"</code>, <code>role="alert"</code>)</li>
                    <li><code>aria-label</code> — accessible name when no visible text is present</li>
                    <li><code>aria-labelledby="id"</code> — points to another element that names this one</li>
                    <li><code>aria-describedby="id"</code> — points to a description element</li>
                    <li><code>aria-hidden="true"</code> — hides from screen readers (decorative icons)</li>
                    <li><code>aria-expanded="false"</code> — indicates a collapsible section is closed</li>
                    <li><code>aria-live="polite"</code> — announces dynamic content updates</li>
                    <li><code>aria-required="true"</code> — indicates a required field</li>
                </ul>
                <h4>Landmark Roles</h4>
                <p>Landmarks help screen reader users jump between major sections quickly:</p>
                <pre>role="banner"      ? &lt;header&gt;
role="navigation"  ? &lt;nav&gt;
role="main"        ? &lt;main&gt;
role="contentinfo" ? &lt;footer&gt;
role="search"      ? search form container</pre>
                <h3 class="analogy-title">Analogy: Audio Description Track 🎧</h3>
                <p>ARIA is like the audio description track on a film — it describes what's happening for those who can't see the visual cues.</p>
                <div class="warn-box">
                    <h4>⚠️ Bad ARIA Is Worse Than No ARIA</h4>
                    <p>Incorrect ARIA attributes actively confuse screen readers. Always test with a real screen reader (NVDA, VoiceOver, JAWS) or use aXe DevTools.</p>
                </div>
                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>What is ARIA Rule #1, and why is it important?</li>
                        <li>What does <code>aria-live="polite"</code> do for screen reader users?</li>
                        <li>What landmark role corresponds to the <code>&lt;main&gt;</code> element?</li>
                    </ul>
                </div>`,
            starterCode: `<!-- Accessible Tab Widget -->
<div role="tablist" aria-label="Course sections">
  <button role="tab"
          aria-selected="true"
          aria-controls="panel-html"
          id="tab-html">HTML</button>
  <button role="tab"
          aria-selected="false"
          aria-controls="panel-css"
          id="tab-css">CSS</button>
</div>

<div role="tabpanel" id="panel-html"
     aria-labelledby="tab-html">
  <p>HTML content here.</p>
</div>
<div role="tabpanel" id="panel-css"
     aria-labelledby="tab-css" hidden>
  <p>CSS content here.</p>
</div>

<!-- Live region for notifications -->
<div aria-live="polite" id="status"></div>
<button onclick="document.getElementById('status').textContent='Saved!'">
  Save
</button>`,
            xp: 30,
            quiz: [
                { q: "What does ARIA stand for?", options: ["Accessible Rich Internet Applications", "Automated Rendering Interface API", "Accessible Responsive Interface Attributes", "Automated ARIA Interface"], a: 0 },
                { q: "Which ARIA value announces dynamic content updates to screen readers?", options: ["aria-alert", "aria-live='polite'", "aria-announce", "aria-update"], a: 1 },
                { q: "Which native HTML element should you use INSTEAD of <div role='button'>?", options: ["<click>", "<input type='button'>", "<button>", "<span>"], a: 2 },
                { q: "What does aria-hidden='true' do?", options: ["Makes element invisible on screen", "Hides the element from screen readers", "Removes element from DOM", "Adds a label"], a: 1 },
                { q: "Which landmark role corresponds to <main>?", options: ["role='content'", "role='mainarea'", "role='main'", "role='primary'"], a: 2 }
            ],
            dragDrop: ["<div role='tablist'>", "<button role='tab' aria-selected='true'>", "<div role='tabpanel'>", "<div aria-live='polite'>", "</div>"]
        },
        {
            id: "a8", title: "26. Performance & Loading Optimisation",
            content: `
                <div class="why-matters">
                    <h4>🎯 Why This Matters</h4>
                    <p>Web performance is no longer just a "nice-to-have" — it's a critical business requirement. Google's <em>Core Web Vitals</em> are now a direct ranking factor for SEO. A site that loads in 1 second instead of 3 can see double the conversions and half the bounce rate. Performance starts with the choices you make in your HTML structure.</p>
                </div>

                <h3>The Anatomy of a Fast Page</h3>
                <p>When a browser loads a page, it reads the HTML from top to bottom. If it hits a large script or image, it might stop "rendering" the rest of the page until that resource is handled. Professional developers use modern HTML attributes to tell the browser exactly how to prioritize these resources.</p>
                
                <h4>1. Resource Loading Hints</h4>
                <p>Resource hints are like a "heads up" to the browser. They live in the <code>&lt;head&gt;</code>:</p>
                <ul>
                    <li><code>rel="preload"</code> — Fetches a high-priority resource (like a font or hero image) immediately, even before the browser discovers it in a CSS file.</li>
                    <li><code>rel="preconnect"</code> — Opens a connection to a third-party server (like Google Fonts) early, saving valuable milliseconds on the handshake.</li>
                    <li><code>rel="dns-prefetch"</code> — Resolves a domain name to an IP address in the background.</li>
                </ul>

                <h4>2. Non-Blocking Scripts</h4>
                <p>By default, <code>&lt;script&gt;</code> tags block the browser from finishing the HTML. You should almost always use <strong>defer</strong> or <strong>async</strong>:</p>
                <ul>
                    <li><code>defer</code> — Downloads in parallel but waits for the HTML to be fully parsed before running. This is the safest default for most scripts.</li>
                    <li><code>async</code> — Downloads in parallel and runs the instant it's finished, even if the HTML isn't done yet. Use this for independent scripts like analytics.</li>
                </ul>

                <h4>3. Image Performance</h4>
                <p>Images are often the heaviest part of a page. HTML5 features make them faster:</p>
                <ul>
                    <li><code>loading="lazy"</code> — Tells the browser: "Don't download this image until the user scrolls near it." Perfect for images further down the page ("below the fold").</li>
                    <li><code>decoding="async"</code> — Allows the browser to decode image pixels in a separate thread, keeping the main thread responsive for user interactions.</li>
                    <li><strong>Width and Height</strong> — Always include <code>width</code> and <code>height</code> on images to reserve space. This prevents "Layout Shift" where content jumps around as images load.</li>
                </ul>

                <h3 class="analogy-title">Analogy: The Fast-Food Kitchen ðŸŸ</h3>
                <p>A slow kitchen makes every customer wait at the counter until their entire meal is ready. A fast kitchen "defers" the thickshake (slow), "preconnects" to the fry-warmer, and lets customers sit down (render) while the last items are finished. Your HTML is the kitchen manager.</p>

                <div class="key-takeaways">
                    <h4>ðŸš€ Key Takeaways</h4>
                    <ul>
                        <li>Use <code>defer</code> for scripts to prevent blocking the initial page render.</li>
                        <li>Always set <code>width</code> and <code>height</code> on images to prevent Layout Shift.</li>
                        <li>Lazy-load any image that isn't visible in the first view of the screen.</li>
                    </ul>
                </div>

                <div class="common-mistakes">
                    <h4>⚠️ Common Performance Mistakes</h4>
                    <ul>
                        <li>Loading 1MB+ unoptimized JPEG images instead of modern WebP/AVIF formats.</li>
                        <li>Placing non-deferred scripts in the <code>&lt;head&gt;</code>, which pauses page rendering.</li>
                        <li>Skipping the <code>loading="lazy"</code> attribute for dozens of images below the fold.</li>
                    </ul>
                </div>

                <div class="a11y-seo-tip">
                    <h4>ðŸ’¡ Accessibility & SEO Tip</h4>
                    <p><strong>SEO:</strong> Performance is a ranking factor. Use the "Lighthouse" tool in Chrome DevTools to check your scores. <strong>A11y:</strong> Fast sites help users on slow or metered data connections, which is a key part of inclusive design.</p>
                </div>

                <div class="challenge-clue">
                    <h4>✅ Before You Attempt the Quiz</h4>
                    <ul>
                        <li>When should you use <code>defer</code> vs <code>async</code> on scripts?</li>
                        <li>What is the main benefit of <code>rel="preload"</code>?</li>
                        <li>How do <code>width</code> and <code>height</code> attributes improve perceived performance?</li>
                    </ul>
                </div>`,
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Preconnect to CDN early -->
  <link rel="preconnect" href="https://fonts.googleapis.com">

  <!-- Preload critical font -->
  <link rel="preload"
        href="https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50.woff2"
        as="font" type="font/woff2" crossorigin>

  <!-- Critical CSS inline -->
  <style>
    body { font-family: sans-serif; margin: 0; padding: 1rem; background: #0b1120; color: white; }
    h1   { color: #818cf8; }
  </style>

  <!-- Non-critical CSS deferred -->
  <link rel="stylesheet" href="styles.css" media="print" onload="this.media='all'">

  <title>Optimised Page</title>
</head>
<body>
  <h1>Performance Optimised! ðŸš€</h1>

  <!-- Hero image: eager loading (above fold) -->
  <img src="https://picsum.photos/800/300" alt="Hero banner"
       width="800" height="300" loading="eager" decoding="async">

  <!-- Below-fold image: lazy loaded -->
  <img src="https://picsum.photos/400/200" alt="Article image"
       width="400" height="200" loading="lazy">

  <!-- Scripts at end with defer -->
  <script src="analytics.js" async></script>
  <script src="app.js" defer></script>
</body>
</html>`,
            xp: 30,
            quiz: [
                { q: "Which script attribute downloads the file in parallel and runs only AFTER HTML parsing is complete?", options: ["async", "defer", "wait", "hold"], a: 1 },
                { q: "What does loading='lazy' do on an <img> tag?", options: ["Blurs the image", "Defers loading until it is near the viewport", "Reduces image quality", "Forces a reload"], a: 1 },
                { q: "Which attribute helps prevent 'Layout Shift' (content jumping) on image load?", options: ["alt", "src", "width and height", "decoding"], a: 2 },
                { q: "What is the primary benefit of <link rel='preload'>?", options: ["It compresses files", "It fetches high-priority resources early", "It fixes CSS bugs", "It hides content from Google"], a: 1 },
                { q: "Why should you use WebP over JPEG?", options: ["It supports 3D", "It's a Google requirement", "It offers much smaller file sizes with similar quality", "It's easier to code"], a: 2 }
            ],
            dragDrop: ["<link rel='preconnect' href='...'>", "<link rel='preload' href='font' as='font'>", "<style>/* critical CSS */</style>", "<img loading='lazy' width='400' height='300'>", "<script src='app.js' defer></script>"]
        },
        {
            id: "a9", title: "27. Capstone — Professional Portfolio",
            content: `
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Portfolio of [Your Name] — Front-End Developer">
  <meta property="og:title" content="[Your Name] | Developer">
  <meta property="og:image" content="preview.png">
  <title>[Your Name] | Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "[Your Name]",
    "jobTitle": "Front-End Developer",
    "url": "https://yoursite.com"
  }
  </script>
</head>
<body>
  <!-- Skip link for keyboard users -->
  <a href="#main-content" style="position:absolute;left:-9999px">
    Skip to content
  </a>

  <header role="banner">
    <nav aria-label="Main navigation">
      <a href="#about">About</a> |
      <a href="#projects">Projects</a> |
      <a href="#contact">Contact</a>
    </nav>
    <h1>[Your Name]</h1>
    <p>Front-End Developer &amp; HTML Ninja ðŸ¥·</p>
  </header>

  <main id="main-content" role="main">

    <section id="about">
      <h2>About Me</h2>
      <img src="https://picsum.photos/150/150" alt="Profile photo of [Name]"
           width="150" height="150" loading="eager">
      <p>I build accessible, fast, and beautiful websites...</p>
    </section>

    <section id="projects">
      <h2>Projects</h2>
      <article>
        <h3>Project 1</h3>
        <p>Description of your project.</p>
        <a href="#" aria-label="View Project 1 on GitHub">GitHub &rarr;</a>
      </article>
      <article>
        <h3>Project 2</h3>
        <p>Description of your project.</p>
        <a href="#" aria-label="View Project 2 live">Live Demo &rarr;</a>
      </article>
    </section>

    <section id="contact">
      <h2>Contact</h2>
      <form>
        <label for="name">Name:</label>
        <input id="name" type="text" name="name" required><br>
        <label for="email">Email:</label>
        <input id="email" type="email" name="email" required><br>
        <label for="message">Message:</label><br>
        <textarea id="message" name="message" rows="5" required></textarea><br>
        <button type="submit">Send Message</button>
      </form>
    </section>

  </main>

  <footer role="contentinfo">
    <p>&copy; 2026 [Your Name] &mdash; Built with pure HTML ðŸ’™</p>
  </footer>

</body>
</html>`,
            xp: 100,
            quiz: [
                { q: "What is a skip-to-content link used for?", options: ["Page breadcrumbs", "Allows keyboard users to jump past navigation", "SEO anchor", "Fast load"], a: 1 },
                { q: "Which role attribute is correct for a <footer>?", options: ["role='footer'", "role='contentinfo'", "role='bottom'", "role='end'"], a: 1 },
                { q: "Which platform offers free static site hosting for portfolios?", options: ["AWS EC2", "GitHub Pages", "Azure VMs", "Firebase Functions"], a: 1 }
            ]
        }
    ]
    ,
    combat: {
        beginner: [
            {
                id: "c_b1",
                rank: "C",
                title: "The Syntax Void",
                desc: "The foundations are crumbling. Fix basic structural errors to stabilize the gateway.",
                xp: 50,
                challenges: [
                    {
                        q: "The main heading is missing its closing tag. Fix it!",
                        code: "<h1>Cyber Dungeon",
                        check: (c) => c.trim().toLowerCase() === "<h1>cyber dungeon</h1>"
                    },
                    {
                        q: "This paragraph is leaking! Close the tag correctly.",
                        code: "<p>Warning: System Integrity Compromised.",
                        check: (c) => c.trim().toLowerCase().endsWith("</p>")
                    },
                    {
                        q: "Repair the broken <img> tag by adding the correct closing bracket.",
                        code: "<img src='boss.png' ",
                        check: (c) => c.includes(">")
                    },
                    {
                        q: "A simple list item is lost. Wrap it in a proper unordered list tag.",
                        code: "<li>Data Fragment</li>",
                        check: (c) => c.toLowerCase().includes("<ul>") && c.toLowerCase().includes("</ul>")
                    }
                ]
            },
            {
                id: "c_b2",
                rank: "B",
                title: "Attributes of Power",
                desc: "Anomalies detected in the metadata. Precise attributes are required to proceed.",
                xp: 100,
                challenges: [
                    {
                        q: "Add an 'alt' attribute with value 'enemy' to this image.",
                        code: "<img src='shadow.png'>",
                        check: (c) => c.toLowerCase().includes('alt="enemy"') || c.toLowerCase().includes("alt='enemy'")
                    },
                    {
                        q: "Connect the portal using a hyperlink pointing to '#nexus'.",
                        code: "<a>Enter Nexus</a>",
                        check: (c) => c.toLowerCase().includes("href='#nexus'") || c.toLowerCase().includes('href="#nexus"')
                    },
                    {
                        q: "Set the image width to 300.",
                        code: "<img src='portal.png' alt='portal'>",
                        check: (c) => c.toLowerCase().includes('width="300"') || c.toLowerCase().includes("width='300'")
                    }
                ]
            }
        ],
        intermediate: [
            {
                id: "c_i1",
                rank: "A",
                title: "Semantic Storm",
                desc: "Deep core structures are unravelling. Use HTML5 Semantic elements to restore order.",
                xp: 200,
                challenges: [
                    {
                        q: "Wrap the navigation links in a proper <nav> tag.",
                        code: "<a href='#h'>Home</a><a href='#a'>About</a>",
                        check: (c) => c.toLowerCase().startsWith("<nav>") && c.toLowerCase().endsWith("</nav>")
                    },
                    {
                        q: "This main content lacks the <main> landmark. Wrap it!",
                        code: "<h2>Core Module</h2><p>Running diagnostics...</p>",
                        check: (c) => c.toLowerCase().includes("<main>") && c.toLowerCase().includes("</main>")
                    },
                    {
                        q: "The footer information is floating. Use the <footer> tag.",
                        code: "<p>&copy; 2026 Nexus</p>",
                        check: (c) => c.toLowerCase().includes("<footer>") && c.toLowerCase().includes("</footer>")
                    }
                ]
            },
            {
                id: "c_i2",
                rank: "S",
                title: "The Form Fortress",
                desc: "Security protocols breached. Repair the input validations to lock the system.",
                xp: 350,
                challenges: [
                    {
                        q: "Change this input to type='password'.",
                        code: "<input type='text' name='pass'>",
                        check: (c) => c.toLowerCase().includes("type='password'") || c.toLowerCase().includes('type="password"')
                    },
                    {
                        q: "Make this email field 'required'.",
                        code: "<input type='email' id='mail'>",
                        check: (c) => c.toLowerCase().includes("required")
                    },
                    {
                        q: "Add a label with for='usr' for this input.",
                        code: "<input id='usr'>",
                        check: (c) => c.toLowerCase().includes("<label for='usr'>") || c.toLowerCase().includes('<label for="usr">')
                    }
                ]
            }
        ],
        advanced: [
            {
                id: "c_a1",
                rank: "S",
                title: "The Performance Peak",
                desc: "The system is lagging. Optimize the resource loading to reach light speed.",
                xp: 500,
                challenges: [
                    {
                        q: "Add the 'defer' attribute to this script.",
                        code: "<script src='heavy-logic.js'></script>",
                        check: (c) => c.toLowerCase().includes("defer")
                    },
                    {
                        q: "Lazy-load this heavy background image.",
                        code: "<img src='nebula-4k.jpg'>",
                        check: (c) => c.toLowerCase().includes("loading='lazy'") || c.toLowerCase().includes('loading="lazy"')
                    },
                    {
                        q: "Preconnect to 'https://fonts.gstatic.com' for faster font loading.",
                        code: "<link href='...'>",
                        check: (c) => c.toLowerCase().includes("rel='preconnect'") || c.toLowerCase().includes('rel="preconnect"')
                    }
                ]
            }
        ]
    }
};

// Curriculum upgrade: keep existing UI/engine, replace lesson sequencing/content.
(function applyHtmlMasteryCurriculum() {
    function lessonTemplate({
        explanation,
        codeExample,
        visualDemo,
        practice,
        miniChallenge,
        mistakes,
        realWorld,
        accessibility
    }) {
        return `
            <div class="why-matters">
                <h4>Why This Matters</h4>
                <p>${explanation}</p>
            </div>
            <h3>Clean Code Example</h3>
            <pre>${codeExample}</pre>
            <h3>Visual Demonstration</h3>
            <p>${visualDemo}</p>
            <div class="fact-box">
                <h4>Practice Exercises</h4>
                <ul>${practice.map((p) => `<li>${p}</li>`).join('')}</ul>
            </div>
            <div class="challenge-clue">
                <h4>Mini Challenge</h4>
                <p>${miniChallenge}</p>
            </div>
            <div class="warn-box">
                <h4>Common Mistakes</h4>
                <ul>${mistakes.map((m) => `<li>${m}</li>`).join('')}</ul>
            </div>
            <div class="fact-box">
                <h4>Real-World Usage</h4>
                <p>${realWorld}</p>
            </div>
            <div class="fact-box">
                <h4>Accessibility + Standards Note (MDN/W3C)</h4>
                <p>${accessibility}</p>
            </div>
        `;
    }

    HCData.beginner = [
        {
            id: "f1",
            title: "1. HTML Introduction, Editors, Basic Structure",
            content: lessonTemplate({
                explanation: "HTML is the semantic structure layer of the web. Start with valid document setup and efficient editor workflow.",
                codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My First HTML Page</title>
</head>
<body>
  <h1>Hello, HTML!</h1>
</body>
</html>`,
                visualDemo: "Open this in browser: tab title appears, heading renders as top-level semantic content.",
                practice: [
                    "Create a page with proper doctype, html, head, and body.",
                    "Set a meaningful page title.",
                    "Use a code editor with auto-format enabled."
                ],
                miniChallenge: "Build a valid HTML skeleton from memory in under 3 minutes.",
                mistakes: [
                    "Missing DOCTYPE.",
                    "Forgetting lang attribute.",
                    "Putting visible elements inside <head>."
                ],
                realWorld: "Every production page in web apps starts with this exact structural foundation.",
                accessibility: "Use <html lang='...'> and correct heading hierarchy for screen reader clarity."
            }),
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Starter Page</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>Build from here.</p>
</body>
</html>`,
            xp: 20,
            quiz: [
                { q: "Which declaration should be first in HTML5?", options: ["<html>", "<!DOCTYPE html>", "<head>", "<meta charset>"], a: 1 },
                { q: "What does <title> control?", options: ["Main page heading", "Browser tab title", "Image alt text", "URL path"], a: 1 },
                { q: "Why include lang attribute?", options: ["For CSS", "For accessibility and language parsing", "For JavaScript only", "Not needed"], a: 1 }
            ],
            dragDrop: ["<!DOCTYPE html>", "<html lang='en'>", "<head>", "<title>Page</title>", "</head>", "<body>", "</body>", "</html>"]
        },
        {
            id: "f2",
            title: "2. Elements, Attributes, Headings, Paragraphs, Comments",
            content: lessonTemplate({
                explanation: "Elements define meaning; attributes add detail. Headings and paragraphs create readable structure.",
                codeExample: `<h1>Main Topic</h1>
<p id="intro" class="lead">Structured text paragraph.</p>
<!-- This is a developer comment -->
<img src="avatar.png" alt="Profile avatar">`,
                visualDemo: "Inspect element tree: h1 and p establish content hierarchy, comments stay invisible.",
                practice: [
                    "Write h1-h3 hierarchy without skipping levels.",
                    "Add id/class/alt attributes correctly.",
                    "Add comments to document sections."
                ],
                miniChallenge: "Create a profile section with one heading and two paragraphs using attributes.",
                mistakes: [
                    "Using headings by size only, not meaning.",
                    "Missing alt on images.",
                    "Placing critical info inside comments."
                ],
                realWorld: "CMS templates and blog pages rely on correct semantic heading/paragraph patterns.",
                accessibility: "Use one logical h1 and meaningful alt text for non-decorative images."
            }),
            starterCode: `<h1>About Me</h1>
<p class="bio">I am learning semantic HTML.</p>
<img src="me.jpg" alt="Portrait of learner">`,
            xp: 20,
            quiz: [
                { q: "Which attribute is critical for informative images?", options: ["title", "srcset", "alt", "target"], a: 2 },
                { q: "HTML comments are visible to users?", options: ["Always", "Never in normal rendering", "Only on mobile", "Only in Firefox"], a: 1 },
                { q: "Heading tags should primarily reflect:", options: ["Visual size", "Semantic structure", "Color theme", "Animation level"], a: 1 }
            ]
        },
        {
            id: "f3",
            title: "3. Styles, Formatting, Quotations, Colors, CSS Basics",
            content: lessonTemplate({
                explanation: "Apply meaning-focused formatting and basic style safely while understanding separation of structure vs presentation.",
                codeExample: `<p><strong>Important:</strong> Read the docs.</p>
<blockquote cite="https://developer.mozilla.org/">Semantic HTML improves accessibility.</blockquote>
<p style="color:#1d4ed8;">Inline style demo only</p>`,
                visualDemo: "Compare semantic tags (<strong>, <em>, <blockquote>) with purely visual styling.",
                practice: [
                    "Use strong/em tags for meaning, not only bold/italic looks.",
                    "Apply one inline style example and then move it to CSS.",
                    "Use hex color values consistently."
                ],
                miniChallenge: "Build a quote card with semantic quotation elements and readable color contrast.",
                mistakes: [
                    "Using inline styles everywhere.",
                    "Ignoring contrast between text and background.",
                    "Using <b>/<i> when semantic emphasis is intended."
                ],
                realWorld: "Editorial pages, testimonials, and docs need meaningful text emphasis and quote semantics.",
                accessibility: "Prefer semantic emphasis; maintain WCAG-compliant contrast."
            }),
            starterCode: `<p><em>Practice semantic formatting.</em></p>
<blockquote>Good structure scales.</blockquote>`,
            xp: 25,
            quiz: [
                { q: "Best long-term approach for styling?", options: ["Inline styles only", "External CSS", "No CSS", "Attributes for all styles"], a: 1 },
                { q: "Which element is semantic for a quotation block?", options: ["<qbox>", "<quote>", "<blockquote>", "<prequote>"], a: 2 },
                { q: "Strong contrast matters mostly for:", options: ["Animation speed", "Accessibility and readability", "SEO only", "Browser compatibility"], a: 1 }
            ]
        },
        {
            id: "f4",
            title: "4. Links, Images, Favicon, Page Title",
            content: lessonTemplate({
                explanation: "Navigation and media are core to every page. Build robust links and image usage with descriptive metadata.",
                codeExample: `<head>
  <title>Docs Home</title>
  <link rel="icon" href="favicon.ico" type="image/x-icon">
</head>
<a href="about.html">About</a>
<img src="team.jpg" alt="Team in office">`,
                visualDemo: "Favicon appears in tab, link navigates, image renders with fallback description.",
                practice: [
                    "Create internal and external links with clear text.",
                    "Add favicon to a sample page.",
                    "Use descriptive image alt text."
                ],
                miniChallenge: "Build a mini navigation header with logo image and three links.",
                mistakes: [
                    "Using 'click here' as link text.",
                    "Broken relative paths.",
                    "Missing favicon and page title consistency."
                ],
                realWorld: "SaaS dashboards, docs portals, and portfolios depend on reliable linking/media structure.",
                accessibility: "Write descriptive link text and meaningful alt attributes."
            }),
            starterCode: `<a href="index.html">Home</a>
<a href="contact.html">Contact</a>
<img src="logo.png" alt="Company logo">`,
            xp: 25,
            quiz: [
                { q: "Best link text:", options: ["Click here", "Read more", "View pricing plans", "Link"], a: 2 },
                { q: "Favicon is configured with:", options: ["<meta icon>", "<link rel='icon'>", "<img rel='icon'>", "<icon>"], a: 1 },
                { q: "Alt text should:", options: ["Be empty always", "Describe meaningful image content", "Repeat file name", "Contain only keywords"], a: 1 }
            ],
            dragDrop: ["<head>", "<title>Docs</title>", "<link rel='icon' href='favicon.ico'>", "</head>"]
        },
        {
            id: "f5",
            title: "5. Foundations Mini Project — First Complete Page",
            content: lessonTemplate({
                explanation: "Combine all foundations into one coherent page with semantic structure and clean basics.",
                codeExample: `<main>
  <h1>My Learning Journal</h1>
  <p>Welcome to my first complete HTML page.</p>
  <blockquote>Consistency beats complexity.</blockquote>
  <a href="projects.html">View Projects</a>
</main>`,
                visualDemo: "Single-page layout with heading, paragraphs, links, quote, image, and metadata.",
                practice: [
                    "Assemble a complete valid HTML document.",
                    "Use at least one heading, paragraph, link, and image.",
                    "Include title + favicon + comments."
                ],
                miniChallenge: "Ship a polished “First Page” with no validation errors.",
                mistakes: [
                    "Forgetting closing tags.",
                    "Skipping semantic structure.",
                    "Using invalid nesting."
                ],
                realWorld: "Portfolio first page / project README-style web page.",
                accessibility: "Validate structure and run quick keyboard navigation checks."
            }),
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>First Project</title>
</head>
<body>
  <main>
    <h1>Project Start</h1>
    <p>Complete this page.</p>
  </main>
</body>
</html>`,
            xp: 35,
            quiz: [
                { q: "Goal of this mini project?", options: ["Use every HTML tag ever", "Build one valid semantic page", "Only add CSS", "Only add JS"], a: 1 },
                { q: "What should you check before submit?", options: ["Semantics + validity", "Only colors", "Only image size", "Nothing"], a: 0 }
            ]
        }
    ];

    HCData.intermediate = [
        {
            id: "s1",
            title: "6. Tables and Lists",
            content: lessonTemplate({
                explanation: "Use tables for tabular data only and lists for grouped related items.",
                codeExample: `<table>
  <caption>Monthly Plan</caption>
  <tr><th>Tier</th><th>Price</th></tr>
  <tr><td>Basic</td><td>$9</td></tr>
</table>
<ul><li>Fast</li><li>Reliable</li></ul>`,
                visualDemo: "Table shows aligned rows/columns; list shows related feature bullets.",
                practice: ["Build one data table with caption.", "Create ul and ol examples."],
                miniChallenge: "Design a pricing table plus feature list for a product section.",
                mistakes: ["Using tables for page layout.", "Missing th/caption semantics."],
                realWorld: "Pricing pages, analytics data panels.",
                accessibility: "Use table headers and captions for assistive tech context."
            }),
            starterCode: `<table>
  <caption>Team Members</caption>
  <tr><th>Name</th><th>Role</th></tr>
  <tr><td>Ana</td><td>Designer</td></tr>
</table>`,
            xp: 25,
            quiz: [
                { q: "Best use of <table>?", options: ["Page layout grid", "Tabular data", "Navigation menu", "Image gallery"], a: 1 },
                { q: "Which element labels a table title?", options: ["<thead>", "<caption>", "<summary>", "<legend>"], a: 1 }
            ]
        },
        {
            id: "s2",
            title: "7. Block & Inline, Div, Classes, Id, Buttons",
            content: lessonTemplate({
                explanation: "Understand structural containers and targeting hooks used by CSS/JS.",
                codeExample: `<div class="card" id="feature-card">
  <span>Inline label</span>
  <button type="button">Action</button>
</div>`,
                visualDemo: "Block elements stack; inline elements flow in text; class/id enable styling and scripting hooks.",
                practice: ["Create two cards with shared class.", "Use unique id for a primary section."],
                miniChallenge: "Build three action cards with buttons and proper structural wrappers.",
                mistakes: ["Duplicating same id on multiple elements.", "Using div for everything when semantic tags are better."],
                realWorld: "Component-based UI cards and action panels.",
                accessibility: "Buttons should use <button>, not clickable <div>."
            }),
            starterCode: `<div class="panel"><button type="button">Save</button></div>`,
            xp: 25,
            quiz: [
                { q: "ID values in one page should be:", options: ["Reusable many times", "Unique", "Uppercase only", "Numeric only"], a: 1 },
                { q: "Best element for clickable action?", options: ["div", "span", "button", "b"], a: 2 }
            ]
        },
        {
            id: "s3",
            title: "8. Iframes, JavaScript Hooking, File Paths",
            content: lessonTemplate({
                explanation: "Embed external content safely and reference assets/scripts with correct path strategy.",
                codeExample: `<iframe src="https://example.com" title="External content" loading="lazy"></iframe>
<script src="./js/app.js" defer></script>
<img src="./assets/cover.jpg" alt="Course cover">`,
                visualDemo: "Embedded frame loads external context; defer script waits for HTML parse.",
                practice: ["Use relative and root-relative paths.", "Embed one iframe with title."],
                miniChallenge: "Fix three broken file paths in a starter snippet.",
                mistakes: ["Missing iframe title.", "Wrong relative path depth.", "Blocking render with non-deferred script."],
                realWorld: "Map embeds, docs embeds, analytics widgets.",
                accessibility: "Always provide iframe title and avoid unnecessary embeds."
            }),
            starterCode: `<script src="main.js"></script>
<img src="images/banner.png" alt="Banner">`,
            xp: 25,
            quiz: [
                { q: "Why use defer on script?", options: ["To hide JS code", "To delay parse-blocking execution", "To compress images", "To improve CSS"], a: 1 },
                { q: "Iframe requires which attribute for accessibility?", options: ["alt", "title", "name", "target"], a: 1 }
            ],
            dragDrop: ["<script src='app.js' defer></script>", "<img src='./assets/pic.jpg' alt='Picture'>"]
        },
        {
            id: "s4",
            title: "9. Head, Layout, Responsive Fundamentals + Semantics",
            content: lessonTemplate({
                explanation: "Use semantic landmarks and responsive meta setup to create maintainable page architecture.",
                codeExample: `<header>...</header>
<nav>...</nav>
<main>...</main>
<section>...</section>
<footer>...</footer>`,
                visualDemo: "Landmark regions become clearer to both users and assistive technologies.",
                practice: ["Refactor div-heavy page into semantic elements.", "Add responsive viewport meta."],
                miniChallenge: "Convert non-semantic layout to semantic structure in under 10 edits.",
                mistakes: ["Multiple main elements.", "No landmark separation.", "Missing viewport meta."],
                realWorld: "Scalable site templates and design system page shells.",
                accessibility: "Landmarks improve screen reader navigation and SEO document understanding."
            }),
            starterCode: `<div class="top">Header</div>
<div class="content">Main content</div>
<div class="bottom">Footer</div>`,
            xp: 30,
            quiz: [
                { q: "Which element should represent primary page content?", options: ["section", "div", "main", "article only"], a: 2 },
                { q: "Responsive viewport meta is placed in:", options: ["body", "footer", "head", "script"], a: 2 }
            ]
        },
        {
            id: "s5",
            title: "10. Advanced HTML: Computercode, Entities, Symbols, Emojis, Charset, URL Encode, HTML vs XHTML, Style Guide",
            content: lessonTemplate({
                explanation: "Advanced HTML improves precision and compatibility for technical content and internationalized pages.",
                codeExample: `<p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd></p>
<p>&copy; 2026 &mdash; price is 100&nbsp;USD</p>
<code>&lt;article&gt;Semantic block&lt;/article&gt;</code>`,
                visualDemo: "Entities render reserved characters safely and preserve spacing/symbol intent.",
                practice: ["Use code/kbd/samp tags in a docs snippet.", "Encode special chars with entities."],
                miniChallenge: "Write a mini style guide section with proper code semantics and encoded symbols.",
                mistakes: ["Pasting raw < and > in text without encoding.", "Ignoring charset declaration.", "Mixing XHTML-style constraints unknowingly."],
                realWorld: "Developer docs, multilingual websites, and standards-compliant publishing.",
                accessibility: "Semantic code tags improve comprehension for assistive technologies and maintainers."
            }),
            starterCode: `<p>Use &lt;h1&gt; for primary headings.</p>
<p>&copy; 2026</p>`,
            xp: 30,
            quiz: [
                { q: "Which tag marks keyboard input?", options: ["<code>", "<kbd>", "<samp>", "<var>"], a: 1 },
                { q: "Why use HTML entities?", options: ["Only for styling", "To encode reserved/special characters safely", "To compress files", "To run JS"], a: 1 },
                { q: "UTF-8 charset should be declared where?", options: ["Footer", "Head meta", "Inside paragraph", "CSS file"], a: 1 }
            ]
        },
        {
            id: "s6",
            title: "11. Intermediate Mini Project — Structured Multi-Section Page",
            content: lessonTemplate({
                explanation: "Integrate structure topics into a complete semantic page architecture.",
                codeExample: `<header>Site Header</header>
<nav>Navigation</nav>
<main>
  <section>Content</section>
  <aside>Related links</aside>
</main>
<footer>Footer</footer>`,
                visualDemo: "Page sections are clearly mapped and ready for CSS layout layer.",
                practice: ["Build table + list + semantic regions in one page.", "Use classes/ids sparingly and meaningfully."],
                miniChallenge: "Ship a clean intermediate page with no repeated ids and valid landmarks.",
                mistakes: ["Over-nesting without meaning.", "Skipping heading hierarchy in sections."],
                realWorld: "Company about pages and documentation landing pages.",
                accessibility: "Ensure landmarks, heading order, and link clarity are preserved."
            }),
            starterCode: `<main><h1>Project Shell</h1></main>`,
            xp: 40,
            quiz: [
                { q: "Intermediate project should prove:", options: ["Only styling skill", "Semantic and structural fluency", "Backend knowledge", "Animation only"], a: 1 }
            ]
        }
    ];

    HCData.advanced = [
        {
            id: "a1",
            title: "12. Forms Core: Form Elements, Attributes, Input Types/Attributes",
            content: lessonTemplate({
                explanation: "Forms collect user data; semantic structure and built-in validation improve UX and safety.",
                codeExample: `<form>
  <label for="email">Email</label>
  <input id="email" type="email" required autocomplete="email">
  <label for="role">Role</label>
  <select id="role"><option>Student</option></select>
  <button type="submit">Submit</button>
</form>`,
                visualDemo: "Browser validates invalid email format before submission.",
                practice: ["Build login form with required fields.", "Use label-for and id links correctly."],
                miniChallenge: "Create registration form using at least 5 different input types.",
                mistakes: ["Missing labels.", "Using placeholder as label replacement.", "No required constraints where needed."],
                realWorld: "Signup/login, checkout, feedback forms.",
                accessibility: "Every form control needs an associated label; use fieldset/legend for grouped controls."
            }),
            starterCode: `<form>
  <label for="name">Name</label>
  <input id="name" type="text" required>
  <button type="submit">Send</button>
</form>`,
            xp: 35,
            quiz: [
                { q: "Best way to connect label and input?", options: ["Same class", "Label for + input id", "Placeholder", "Name attr only"], a: 1 },
                { q: "Which input type validates email format?", options: ["text", "mail", "email", "address"], a: 2 }
            ],
            dragDrop: ["<form>", "<fieldset>", "<legend>Account</legend>", "<input type='email' required>", "<button type='submit'>", "</fieldset>", "</form>"]
        },
        {
            id: "a2",
            title: "13. Media + Embedding: Plug-ins, Iframes, YouTube",
            content: lessonTemplate({
                explanation: "Embed media responsibly with performance and accessibility in mind.",
                codeExample: `<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Course intro video"
  loading="lazy"
  allowfullscreen>
</iframe>`,
                visualDemo: "Embedded video loads only when needed and remains keyboard/screen-reader discoverable.",
                practice: ["Embed one YouTube video with title and lazy loading.", "Add fallback text for unsupported media."],
                miniChallenge: "Build a media section with one video embed and one local audio element.",
                mistakes: ["No iframe title.", "Autoplaying media without user control.", "Too many heavy embeds."],
                realWorld: "Course platforms, docs with demos, marketing sections.",
                accessibility: "Provide descriptive titles/captions and avoid autoplay with sound."
            }),
            starterCode: `<iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ" title="Demo video"></iframe>`,
            xp: 30,
            quiz: [
                { q: "Which iframe attribute improves accessibility most directly?", options: ["sandbox", "title", "width", "allow"], a: 1 },
                { q: "loading='lazy' helps with:", options: ["SEO tags", "Performance", "Form validation", "CSS specificity"], a: 1 }
            ]
        },
        {
            id: "a3",
            title: "14. Final Capstone — Complete Semantic Responsive Website",
            content: lessonTemplate({
                explanation: "Capstone combines all topics into a production-style HTML website skeleton ready for CSS enhancement.",
                codeExample: `<header>Brand + Nav</header>
<main>
  <section id="hero">Hero</section>
  <section id="features">Features</section>
  <section id="projects">Projects</section>
  <section id="contact">
    <form>...</form>
  </section>
</main>
<footer>Copyright</footer>`,
                visualDemo: "A complete multi-section site with semantic landmarks, forms, media embeds, and clean structure.",
                practice: [
                    "Implement all major semantic sections.",
                    "Add form validation and one media embed.",
                    "Ensure headings and landmark flow are correct."
                ],
                miniChallenge: "Pass capstone checklist: valid structure, semantic landmarks, accessible forms, clean file paths.",
                mistakes: [
                    "Using div-only architecture.",
                    "Broken internal navigation anchors.",
                    "No responsive meta / poor heading structure."
                ],
                realWorld: "Portfolio, business landing page, or product showcase skeleton before CSS and JS layers.",
                accessibility: "Include skip link, landmarks, logical headings, labels, alt text, and keyboard-test navigation."
            }),
            starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HTML Mastery Capstone</title>
</head>
<body>
  <a href="#main-content">Skip to main content</a>
  <header><h1>My Site</h1></header>
  <main id="main-content"></main>
  <footer>&copy; 2026</footer>
</body>
</html>`,
            xp: 80,
            quiz: [
                { q: "Capstone must demonstrate:", options: ["Only tables", "Full semantic + accessibility coverage", "Only forms", "Only embeds"], a: 1 },
                { q: "Best final validation step:", options: ["Guessing manually", "Run HTML validator + keyboard test", "Remove labels", "Use inline styles only"], a: 1 },
                { q: "Mastery roadmap ends with:", options: ["Random snippet", "Complete website capstone", "Single paragraph", "Only quiz"], a: 1 }
            ]
        }
    ];
})();

window.HCApp = {
    state: { xp: 0, level: 1, streak: 0, completed: [], currentLevel: 'beginner', currentLessonId: null },
    _cloudSynced: false,
    dragSource: null,
    init() {
        if (!isHtmlCoursePage()) return;

        this.loadState();
        this.renderSidebar();
        this.updateStats();
        if (!this.state.currentLessonId) this.loadLesson(HCData.beginner[0]);

        // Initialize AuthSync and sync with cloud data
        if (typeof AuthSync !== 'undefined') {
            AuthSync.init((cloudData) => {
                if (cloudData) {
                    console.log("HCApp: Merging cloud data", cloudData);
                    this.state.xp = Math.max(this.state.xp || 0, cloudData.xp || 0);
                    this.state.level = Math.max(this.state.level || 1, cloudData.level || 1);
                    this.state.streak = Math.max(this.state.streak || 0, cloudData.streak || 0);

                    // Merge completed lessons
                    const cloudLessons = cloudData.completedLessons || [];
                    this.state.completed = [...new Set([...(this.state.completed || []), ...cloudLessons])];

                    // Merge weak areas
                    if (cloudData.weakAreas) {
                        const localWeakKey = 'nexus_weak_areas';
                        const localWeak = JSON.parse(localStorage.getItem(localWeakKey) || '{}');
                        const mergedWeak = { ...localWeak };

                        for (const topic in cloudData.weakAreas) {
                            if (!mergedWeak[topic]) mergedWeak[topic] = cloudData.weakAreas[topic];
                            else {
                                mergedWeak[topic].quiz = Math.max(mergedWeak[topic].quiz || 0, cloudData.weakAreas[topic].quiz || 0);
                                mergedWeak[topic].drag = Math.max(mergedWeak[topic].drag || 0, cloudData.weakAreas[topic].drag || 0);
                            }
                        }
                        localStorage.setItem(localWeakKey, JSON.stringify(mergedWeak));
                    }
                    // Merge achievements
                    this.state.unlockedAchievements = [...new Set([...(this.state.unlockedAchievements || []), ...(cloudData.unlockedAchievements || [])])];

                    this.saveState(); // Save merged result locally and sync back if needed
                    this.renderSidebar();
                    this.updateStats();
                }
                this._cloudSynced = true;
            });
        } else {
            this._cloudSynced = true;
        }
    },
    loadState() {
        const saved = localStorage.getItem('htmlCourseState');
        if (saved) {
            try {
                this.state = JSON.parse(saved);
            } catch (e) {
                console.error("HCApp: Error parsing local state", e);
            }
        }
    },
    saveState() {
        localStorage.setItem('htmlCourseState', JSON.stringify(this.state));
        this.updateStats();

        // Sync to Firestore if user is logged in and we have initially synced
        if (typeof AuthSync !== 'undefined' && AuthSync.user && this._cloudSynced) {
            const weakAreas = JSON.parse(localStorage.getItem('nexus_weak_areas') || '{}');
            AuthSync.syncProgress(this.state, weakAreas);
        }
    },
    async unlockAchievement(id) {
        if (typeof AuthSync === 'undefined' || !AuthSync.user) return;
        this.state.unlockedAchievements = this.state.unlockedAchievements || [];
        if (this.state.unlockedAchievements.includes(id)) return;

        try {
            await db.collection('users').doc(AuthSync.user.uid).update({
                unlockedAchievements: firebase.firestore.FieldValue.arrayUnion(id)
            });
            this.state.unlockedAchievements.push(id);
            if (typeof SoundFX !== 'undefined') SoundFX.badgeUnlock();
            // Show badge toast in course
            showBadgeToast(id);
        } catch (e) { console.error("Error unlocking achievement", e); }
    },

    addXP(amount) {
        if (typeof SoundFX !== 'undefined') SoundFX.xpGain();
        this.state.xp += amount;
        this.saveState();

        // Trigger dashboard challenges via AuthSync
        if (typeof AuthSync !== 'undefined' && AuthSync.user) {
            AuthSync.syncDailyChallenge('dc_lesson').then(reward => {
                if (reward > 0) {
                    this.state.xp += reward;
                    this.saveState();
                }
            });
            if (amount >= 50) {
                AuthSync.syncDailyChallenge('dc_xp50').then(reward => {
                    if (reward > 0) {
                        this.state.xp += reward;
                        this.saveState();
                    }
                });
            }
        }
    },

    updateStats() {
        const totalLessons = HCData.beginner.length + HCData.intermediate.length + HCData.advanced.length;
        const completedCount = this.state.completed.length;

        // Recalculate level
        const oldLevel = this.state.level || 1;
        const newLevel = Math.floor(this.state.xp / 100) + 1;
        this.state.level = newLevel;

        if (newLevel > oldLevel) {
            if (typeof SoundFX !== 'undefined') SoundFX.levelUp();
            showLevelUpModal(newLevel);
            if (typeof triggerConfetti === 'function') triggerConfetti();
        }

        // Achievement Milestones
        if (this.state.xp >= 100) this.unlockAchievement('xp_100');
        if (this.state.xp >= 500) this.unlockAchievement('xp_500');
        if (completedCount >= 1) this.unlockAchievement('first_lesson');
        if (completedCount >= 5) this.unlockAchievement('lessons_5');
        if (completedCount >= 10) this.unlockAchievement('lessons_10');

        // Sidebar stats
        const uXp = document.getElementById('user-xp');
        const uLvl = document.getElementById('user-level');
        const uStr = document.getElementById('user-streak');
        if (uXp) uXp.innerText = this.state.xp;
        if (uLvl) uLvl.innerText = this.state.level;
        if (uStr) uStr.innerText = this.state.streak + ' 🔥';

        // Welcome screen stats
        const xpDisplay = document.getElementById('total-xp-display');
        const cmpDisplay = document.getElementById('completed-lessons-display');
        const wStreak = document.getElementById('welcome-streak');
        if (xpDisplay) xpDisplay.innerText = this.state.xp;
        if (cmpDisplay) cmpDisplay.innerText = `${completedCount} / ${totalLessons}`;
        if (wStreak) wStreak.innerText = this.state.streak;

        const begCount = HCData.beginner.filter(l => this.state.completed.includes(l.id)).length;
        const intCount = HCData.intermediate.filter(l => this.state.completed.includes(l.id)).length;
        const advCount = HCData.advanced.filter(l => this.state.completed.includes(l.id)).length;

        const begPct = Math.round(begCount / HCData.beginner.length * 100);
        const intPct = Math.round(intCount / HCData.intermediate.length * 100);
        const advPct = Math.round(advCount / HCData.advanced.length * 100);

        // Beginner always shows progress
        const progBeg = document.getElementById('prog-beginner');
        if (progBeg) progBeg.innerText = `${begCount}/${HCData.beginner.length}`;

        // Intermediate: unlock if beginner complete
        const progInt = document.getElementById('prog-intermediate');
        const lockInt = document.getElementById('hc-lock-intermediate');
        const btnInt = document.getElementById('btn-intermediate');
        if (progInt) progInt.innerText = `${intCount}/${HCData.intermediate.length}`;
        if (begCount >= HCData.beginner.length) {
            if (btnInt) btnInt.classList.remove('locked');
            if (lockInt) lockInt.style.display = 'none';
            if (progInt) progInt.style.display = 'inline';
        } else {
            if (lockInt) lockInt.style.display = '';
            if (progInt) progInt.style.display = 'none';
        }

        // Advanced: unlock if intermediate complete
        const progAdv = document.getElementById('prog-advanced');
        const lockAdv = document.getElementById('hc-lock-advanced');
        const btnAdv = document.getElementById('btn-advanced');
        if (progAdv) progAdv.innerText = `${advCount}/${HCData.advanced.length}`;
        if (intCount >= HCData.intermediate.length) {
            if (btnAdv) btnAdv.classList.remove('locked');
            if (lockAdv) lockAdv.style.display = 'none';
            if (progAdv) progAdv.style.display = 'inline';
        } else {
            if (lockAdv) lockAdv.style.display = '';
            if (progAdv) progAdv.style.display = 'none';
        }

        // Combat: always unlocked for now
        const lockCombat = document.getElementById('hc-lock-combat');
        const btnCombat = document.getElementById('btn-combat');
        if (btnCombat) btnCombat.classList.remove('locked');
        if (lockCombat) lockCombat.style.display = 'none';

        // Animate fill bars (rAF so CSS transition fires after layout)
        requestAnimationFrame(() => {
            const fillBeg = document.getElementById('fill-beginner');
            const fillInt = document.getElementById('fill-intermediate');
            const fillAdv = document.getElementById('fill-advanced');
            if (fillBeg) fillBeg.style.width = `${begPct}%`;
            if (fillInt) fillInt.style.width = `${intPct}%`;
            if (fillAdv) fillAdv.style.width = `${advPct}%`;
        });
    },
    _showToast(msg, type = 'error') {
        let t = document.getElementById('hc-toast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'hc-toast';
            t.style.cssText = 'position:fixed;top:1.25rem;left:50%;transform:translateX(-50%);z-index:9999;padding:0.6rem 1.25rem;border-radius:8px;font-size:0.85rem;font-weight:600;pointer-events:none;transition:opacity 0.4s;opacity:0;max-width:90vw;text-align:center;';
            document.body.appendChild(t);
        }
        t.innerText = msg;
        t.style.background = type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)';
        t.style.border = type === 'error' ? '1px solid rgba(239,68,68,0.3)' : '1px solid rgba(16,185,129,0.3)';
        t.style.color = type === 'error' ? '#fca5a5' : '#6ee7b7';
        t.style.opacity = '1';
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => { t.style.opacity = '0'; }, 2500);
    },
    switchLevel(level) {
        if (level === 'intermediate' && HCData.beginner.some(l => !this.state.completed.includes(l.id))) {
            this._showToast('🔒 Complete all Beginner lessons first!', 'error'); return;
        }
        if (level === 'advanced' && HCData.intermediate.some(l => !this.state.completed.includes(l.id))) {
            this._showToast('🔒 Complete all Intermediate lessons first!', 'error'); return;
        }
        // if (level === 'combat' && HCData.advanced.some(l => !this.state.completed.includes(l.id))) {
        //     this._showToast('|🔒 Complete all Advanced lessons first!', 'error'); return;
        // }
        this.state.currentLevel = level;
        this.renderSidebar();
        document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
        const btn = document.querySelector(`.level-btn[data-level="${level}"]`);
        if (btn) btn.classList.add('active');
    },
    renderSidebar() {
        // Clear all containers
        document.querySelectorAll('.lesson-list-container').forEach(c => {
            c.innerHTML = '';
            c.style.display = 'none';
        });

        const activeListId = `list-${this.state.currentLevel}`;
        const list = document.getElementById(activeListId);
        if (!list) return;

        list.style.display = 'block';

        if (this.state.currentLevel === 'combat') {
            // Show Dungeons categorized by level (Simplified for nested view)
            ['beginner', 'intermediate', 'advanced'].forEach(level => {
                const header = document.createElement('div');
                header.className = 'sidebar-section-header';
                header.innerHTML = `<i data-lucide="shield" style="width:12px;height:12px;"></i> <span style="font-size:0.7rem;">${level.toUpperCase()}</span>`;
                list.appendChild(header);

                const quests = HCData.combat[level];
                quests.forEach((quest, idx) => {
                    const div = document.createElement('div');
                    div.className = 'lesson-item combat-lesson-item';
                    if (this.state.currentLessonId === quest.id) div.classList.add('active');
                    div.innerHTML = `
                        <span class="rank-badge rank-${quest.rank}">${quest.rank}</span>
                        <div class="quest-item-info">
                            <span class="quest-item-title">${quest.title}</span>
                            <span class="quest-item-xp">${quest.xp} XP</span>
                        </div>
                    `;
                    div.onclick = (e) => { e.stopPropagation(); this.loadCombatEntrance(level, idx); };
                    list.appendChild(div);
                });
            });
            if (typeof lucide !== 'undefined') lucide.createIcons();
            return;
        }

        const lessons = HCData[this.state.currentLevel];
        lessons.forEach((lesson, index) => {
            const div = document.createElement('div');
            div.className = `lesson-item ${this.state.completed.includes(lesson.id) ? 'completed' : ''}`;
            if (this.state.currentLessonId === lesson.id) div.classList.add('active');

            const idxSpan = document.createElement('span');
            idxSpan.className = 'lesson-idx';
            idxSpan.textContent = `${index + 1}.`;

            const titleSpan = document.createElement('span');
            titleSpan.className = 'lesson-title-text';
            titleSpan.textContent = ` ${lesson.title}`;

            div.appendChild(idxSpan);
            div.appendChild(titleSpan);
            if (this.state.completed.includes(lesson.id)) {
                const check = document.createElement('span');
                check.innerHTML = ' ✓';
                div.appendChild(check);
            }

            div.onclick = (e) => { e.stopPropagation(); this.loadLesson(lesson); };
            list.appendChild(div);
        });
    },
    loadCombatEntrance(level = 'beginner', index = 0) {
        const quest = HCData.combat[level][index];
        this.state.currentLessonId = quest.id;
        this._currentSelectedQuest = quest;

        // Show lesson view
        document.getElementById('welcome-screen').classList.remove('active');
        document.getElementById('welcome-screen').classList.add('hidden');
        document.getElementById('lesson-view').classList.remove('hidden');
        document.getElementById('lesson-view').classList.add('active');

        // Lesson header
        document.getElementById('lesson-title').innerText = `SYSTEM: RANK ${quest.rank} DUNGEON`;
        const theoryPanel = document.getElementById('lesson-text');
        theoryPanel.classList.add('combat-hq-mode');
        theoryPanel.innerHTML = `
            <div class="syntax-void-bg-wrap">
                <div class="stars-container"></div>
                <div class="black-hole-container">
                    <div class="black-hole">
                        <div class="accretion-disk"></div>
                    </div>
                </div>
                <div class="scary-eyes">
                    <div class="eye"></div>
                    <div class="eye"></div>
                </div>
            </div>
            
            <div class="solo-quest-card">
                <div class="quest-header">
                    <p class="quest-title">Rank ${quest.rank} Quest</p>
                    <h1 class="quest-main-title">${quest.title.toUpperCase()}</h1>
                </div>
                <span class="quest-warning">WARNING: FAILING TO COMPLETE MAY RESULT IN RECOIL DAMAGE</span>
                <p class="quest-desc">
                    ${quest.desc}
                    <br><br>
                    <strong>ENEMIES DETECTED:</strong> ${quest.challenges.length} anomalies.
                </p>
                <div class="quest-footer">
                    <div class="quest-rewards-mini">
                        <span>XP: ${quest.xp}</span>
                        <span>TITLE: HUNTER</span>
                    </div>
                    <button class="quest-accept-btn" onclick="HCApp.launchCombatMode()">
                        ARISE →
                    </button>
                </div>
            </div>
        `;
        document.getElementById('lesson-xp-badge').innerText = `+${quest.xp} XP`;
        const badge = document.getElementById('lesson-num-badge');
        if (badge) badge.innerText = '⚔️';

        const lhpLabel = document.getElementById('lhp-label');
        const lhpBar = document.getElementById('lesson-progress-bar');
        if (lhpLabel) lhpLabel.innerText = `Final Challenge Unlocked`;
        if (lhpBar) lhpBar.style.width = `100%`;

        // Hide editor/tabs for combat info
        document.querySelector('.lesson-interactive').style.display = 'none';
        document.querySelector('.lesson-content-grid').style.gridTemplateColumns = '1fr';
        document.querySelector('.lesson-footer').style.display = 'none';

        this.renderSidebar();
    },
    loadLesson(lesson) {
        this.state.currentLessonId = lesson.id;
        if (typeof CatMascot !== 'undefined') CatMascot.onLessonChange(lesson.id);

        // Show lesson view
        document.getElementById('welcome-screen').classList.remove('active');
        document.getElementById('welcome-screen').classList.add('hidden');
        document.getElementById('lesson-view').classList.remove('hidden');
        document.getElementById('lesson-view').classList.add('active');

        // Restore layout if coming from combat entrance
        const theoryPanel = document.getElementById('lesson-text');
        theoryPanel.classList.remove('combat-hq-mode');
        document.querySelector('.lesson-interactive').style.display = '';
        document.querySelector('.lesson-content-grid').style.gridTemplateColumns = '';
        document.querySelector('.lesson-footer').style.display = '';

        // Lesson header
        document.getElementById('lesson-title').innerText = lesson.title;
        document.getElementById('lesson-text').innerHTML = lesson.content;
        document.getElementById('lesson-xp-badge').innerText = `+${lesson.xp} XP`;

        // Lesson number badge
        const allLessons = [...HCData.beginner, ...HCData.intermediate, ...HCData.advanced];
        const globalIdx = allLessons.findIndex(l => l.id === lesson.id);
        const badge = document.getElementById('lesson-num-badge');
        if (badge) badge.innerText = globalIdx >= 0 ? `L${globalIdx + 1}` : 'L?';

        // Header progress (within current level)
        const levelLessons = HCData[this.state.currentLevel] || [];
        const completedInLevel = levelLessons.filter(l => this.state.completed.includes(l.id)).length;
        const lhpLabel = document.getElementById('lhp-label');
        const lhpBar = document.getElementById('lesson-progress-bar');
        if (lhpLabel) lhpLabel.innerText = `${completedInLevel} / ${levelLessons.length} lessons`;
        if (lhpBar) lhpBar.style.width = `${levelLessons.length ? (completedInLevel / levelLessons.length * 100) : 0}%`;

        // Footer status
        const footerStatus = document.getElementById('lesson-footer-status');
        if (footerStatus) {
            const isDone = this.state.completed.includes(lesson.id);
            footerStatus.innerHTML = isDone ? 'Already completed' : '';
        }

        // Code editor
        document.getElementById('code-editor').value = lesson.starterCode || '';
        this.runCode();
        this.switchTab('editor');
        this.renderSidebar();

        // Drag & Drop
        this._currentDragOriginal = lesson.dragDrop ? [...lesson.dragDrop] : null;
        this._dragAnswered = false;
        this._buildDragItems(lesson.dragDrop, true);

        // Reset drag feedback
        const fb = document.getElementById('drag-feedback');
        if (fb) { fb.className = 'feedback-msg'; fb.innerText = ''; }

        // Quiz
        const quizContainer = document.getElementById('quiz-container');
        quizContainer.innerHTML = '';
        const quizCountBadge = document.getElementById('quiz-count-badge');
        if (lesson.quiz && lesson.quiz.length > 0) {
            if (quizCountBadge) quizCountBadge.innerText = `0 / ${lesson.quiz.length}`;
            lesson.quiz.forEach((q, idx) => {
                const div = document.createElement('div');
                div.className = 'quiz-item';
                div.dataset.answered = 'false';

                const qPara = document.createElement('p');
                const qStrong = document.createElement('strong');
                qStrong.textContent = `Q${idx + 1}: `;
                qPara.appendChild(qStrong);
                qPara.appendChild(document.createTextNode(q.q));
                div.appendChild(qPara);

                const opts = document.createElement('div');
                opts.className = 'quiz-options';
                const feedback = document.createElement('div');
                feedback.className = 'quiz-feedback';
                q.options.forEach((opt, oIdx) => {
                    const btn = document.createElement('button');
                    btn.className = 'quiz-btn';
                    btn.textContent = opt;
                    btn.onclick = () => this.checkQuiz(btn, oIdx, q.a, opts, feedback, lesson.quiz.length);
                    opts.appendChild(btn);
                });
                div.appendChild(opts);
                div.appendChild(feedback);
                quizContainer.appendChild(div);
            });
        } else {
            if (quizCountBadge) quizCountBadge.innerText = '—';
            quizContainer.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;padding:0.5rem;">No quiz for this lesson. Try the code editor!</p>';
        }
    },
    switchTab(tabId) {
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        const tabEl = document.getElementById('tab-' + tabId);
        if (tabEl) tabEl.classList.add('active');

        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        const activeBtn = document.getElementById('tabBtn-' + tabId);
        if (activeBtn) {
            activeBtn.classList.add('active');
            this.updateTabIndicator(activeBtn);
        }
    },
    updateTabIndicator(btn) {
        const indicator = document.getElementById('tab-indicator');
        if (!indicator || !btn) return;
        indicator.style.width = btn.offsetWidth + 'px';
        indicator.style.left = btn.offsetLeft + 'px';
    },
    runCode() {
        const code = document.getElementById('code-editor').value;
        const iframe = document.getElementById('code-preview');
        const doc = iframe.contentDocument || iframe.contentWindow.document;
        doc.open();
        doc.write('<style>body{font-family:sans-serif;padding:0.5rem;color:#333;}</style>' + code);
        doc.close();

        // Trigger "Use the code editor" challenge
        if (typeof AuthSync !== 'undefined') {
            AuthSync.syncDailyChallenge('dc_editor').then(reward => {
                if (reward > 0) {
                    this.state.xp += reward;
                    this.saveState();
                }
            });
        }
    },
    addDragEvents(el) {
        el.addEventListener('dragstart', (e) => { this.dragSource = el; el.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; });
        el.addEventListener('dragend', (e) => { el.classList.remove('dragging'); this.dragSource = null; });
        el.addEventListener('dragover', (e) => { e.preventDefault(); return false; });
        el.addEventListener('drop', (e) => {
            e.stopPropagation();
            if (this.dragSource !== el) {
                let target = e.target;
                if (!target.classList.contains('drag-item')) return;
                const container = document.getElementById('drag-container');
                const allItems = [...container.querySelectorAll('.drag-item')];
                const srcIndex = allItems.indexOf(this.dragSource);
                const tgtIndex = allItems.indexOf(target);
                if (srcIndex < tgtIndex) container.insertBefore(this.dragSource, target.nextSibling);
                else container.insertBefore(this.dragSource, target);
            }
            return false;
        });
    },
    // â”€â”€ Weak-area tracker â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    trackWeakArea(type) {
        // type: 'quiz' | 'drag'
        const lesson = this.getLessonById(this.state.currentLessonId);
        if (!lesson) return;
        const topic = lesson.title || 'Unknown Topic';
        const key = 'nexus_weak_areas';
        const data = JSON.parse(localStorage.getItem(key) || '{}');
        if (!data[topic]) data[topic] = { quiz: 0, drag: 0 };
        data[topic][type] = (data[topic][type] || 0) + 1;
        localStorage.setItem(key, JSON.stringify(data));
        this.saveState();

        // Trigger "Use the code editor" challenge if it's a drag task (closest logical mapping)
        if (type === 'drag' && typeof AuthSync !== 'undefined') AuthSync.syncDailyChallenge('dc_editor');
    },
    // â”€â”€ Drag helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    _buildDragItems(data, shuffle) {
        const container = document.getElementById('drag-container');
        container.innerHTML = '';
        if (!data || !data.length) {
            container.innerHTML = '<p style="color:var(--text-muted);font-size:0.83rem;padding:0.5rem;">No challenge for this lesson.</p>';
            const btn = document.getElementById('check-answer-btn');
            if (btn) btn.disabled = true;
            return;
        }
        const btn = document.getElementById('check-answer-btn');
        if (btn) btn.disabled = false;
        let items = shuffle ? [...data].sort(() => Math.random() - 0.5) : [...data];
        // Ensure shuffle actually changed order (avoid accidental correct order)
        while (shuffle && JSON.stringify(items) === JSON.stringify(data) && data.length > 1) {
            items = [...data].sort(() => Math.random() - 0.5);
        }
        items.forEach(text => {
            const el = document.createElement('div');
            el.className = 'drag-item';
            el.draggable = true;
            el.innerText = text;
            this.addDragEvents(el);
            container.appendChild(el);
        });
    },
    shuffleDragItems() {
        if (!this._currentDragOriginal) return;
        this._dragAnswered = false;
        this._buildDragItems(this._currentDragOriginal, true);
        const fb = document.getElementById('drag-feedback');
        if (fb) { fb.className = 'feedback-msg'; fb.innerText = ''; }
        // Remove per-item color hints
        document.querySelectorAll('.drag-item').forEach(el => el.classList.remove('correct-pos', 'wrong-pos'));
    },
    resetDragDrop() {
        if (!this._currentDragOriginal) return;
        this._dragAnswered = false;
        this._buildDragItems(this._currentDragOriginal, true);
        const fb = document.getElementById('drag-feedback');
        if (fb) { fb.className = 'feedback-msg'; fb.innerText = ''; }
    },
    _showDragFeedback(msg, type) {
        const fb = document.getElementById('drag-feedback');
        if (!fb) return;
        fb.className = `feedback-msg show ${type}`;
        fb.innerText = msg;
    },
    checkDragDrop() {
        const lesson = this.getLessonById(this.state.currentLessonId);
        if (!lesson || !lesson.dragDrop) return;
        const container = document.getElementById('drag-container');
        const items = [...container.querySelectorAll('.drag-item')];
        const currentOrder = items.map(el => el.innerText.trim());
        const correctOrder = lesson.dragDrop.map(s => s.trim());
        const isCorrect = JSON.stringify(currentOrder) === JSON.stringify(correctOrder);

        // Colour each item green/red so user can see exactly what's wrong
        items.forEach((el, i) => {
            el.classList.remove('correct-pos', 'wrong-pos');
            el.classList.add(el.innerText.trim() === correctOrder[i] ? 'correct-pos' : 'wrong-pos');
        });

        if (isCorrect) {
            this._showDragFeedback('Perfect order! +20 XP awarded.', 'success');
            Confetti.burst('big');
            if (!this._dragAnswered) {
                this._dragAnswered = true;
                this.addXP(20);
            }
            // Disable button after correct answer
            const btn = document.getElementById('check-answer-btn');
            if (btn) btn.disabled = true;
        } else {
            const wrongCount = items.filter((el, i) => el.innerText.trim() !== correctOrder[i]).length;
            this._showDragFeedback(`? ${wrongCount} item(s) out of place — red items need moving. Try again!`, 'error');
            this.trackWeakArea('drag');
        }
    },
    checkQuiz(btn, selected, correct, optsContainer, feedbackEl, totalQs) {
        const quizItem = btn.closest('.quiz-item');
        if (quizItem.dataset.answered === 'true') return;

        // Lock all buttons immediately
        const allBtns = optsContainer.querySelectorAll('.quiz-btn');
        allBtns.forEach(b => { b.disabled = true; b.style.cursor = 'default'; });

        // Always reveal the correct answer in green instantly
        allBtns[correct].classList.add('correct');

        if (selected === correct) {
            quizItem.dataset.answered = 'true';
            feedbackEl.innerHTML = `<span class="quiz-correct-msg">Correct! +5 XP</span>`;
            this.addXP(5);
            Confetti.burst();
            // Update quiz counter badge
            if (totalQs) {
                const answered = document.querySelectorAll('.quiz-item[data-answered="true"]').length;
                const badge = document.getElementById('quiz-count-badge');
                if (badge) badge.innerText = `${answered} / ${totalQs}`;
            }
        } else {
            btn.classList.add('incorrect');
            this.trackWeakArea('quiz');
            // Mark as pending-retry (not fully answered — allows retry)
            quizItem.dataset.answered = 'retry';
            feedbackEl.innerHTML = `
                <span class="quiz-wrong-msg">Wrong — correct answer highlighted in green.</span>
                <button class="quiz-retry-btn" onclick="HCApp.retryQuiz(this)">🔁 Try Again</button>
            `;
        }
    },
    retryQuiz(retryBtn) {
        const quizItem = retryBtn.closest('.quiz-item');
        const feedbackEl = quizItem.querySelector('.quiz-feedback');
        const allBtns = quizItem.querySelectorAll('.quiz-btn');
        // Reset all buttons to pristine state
        allBtns.forEach(b => {
            b.disabled = false;
            b.style.cursor = 'pointer';
            b.classList.remove('correct', 'incorrect');
        });
        feedbackEl.innerHTML = '';
        quizItem.dataset.answered = 'false';
    },
    completeLesson() {
        const lesson = this.getLessonById(this.state.currentLessonId);
        if (!lesson) return;

        // â”€â”€ Gate: check quiz completion only (challenge is bonus XP) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
        if (!this.state.completed.includes(this.state.currentLessonId)) {

            // Check quiz: every question must be answered correctly (not on retry)
            if (lesson.quiz && lesson.quiz.length > 0) {
                const quizItems = document.querySelectorAll('.quiz-item');
                const allAnswered = [...quizItems].every(q => q.dataset.answered === 'true');
                if (!allAnswered) {
                    this._showToast('⚠️ Answer all Quiz questions correctly first!', 'error');
                    this.switchTab('quiz');
                    // Shake the next button to give extra visual cue
                    const nextBtn = document.querySelector('.next-btn');
                    if (nextBtn) {
                        nextBtn.style.animation = 'shake 0.35s ease';
                        setTimeout(() => { nextBtn.style.animation = ''; }, 400);
                    }
                    return;
                }
            }
        }

        if (!this.state.completed.includes(this.state.currentLessonId)) {
            this.state.completed.push(this.state.currentLessonId);
            this.addXP(lesson.xp || 10);
            const lastLogin = localStorage.getItem('lastLoginDate');
            const today = new Date().toDateString();
            if (lastLogin !== today) { this.state.streak++; localStorage.setItem('lastLoginDate', today); }
            this.saveState();
            this.renderSidebar();
            // Notify daily challenge system
            if (typeof DailyChallenge !== 'undefined') DailyChallenge.onLessonComplete(this.state.currentLessonId);

            // Trigger "Complete any lesson" challenge on dashboard
            if (typeof AuthSync !== 'undefined') {
                AuthSync.syncDailyChallenge('dc_lesson').then(reward => {
                    if (reward > 0) { this.state.xp += reward; this.saveState(); }
                });
                if (lesson.quiz && lesson.quiz.length > 0) {
                    AuthSync.syncDailyChallenge('dc_quiz').then(reward => {
                        if (reward > 0) { this.state.xp += reward; this.saveState(); }
                    });
                }
            }

            this.showOverlay(lesson.xp || 10);

        } else {
            // Already completed — just navigate to next
            this.goToNextLesson();
        }
    },
    goToNextLesson() {
        const allLessons = [...HCData.beginner, ...HCData.intermediate, ...HCData.advanced];
        const currentIndex = allLessons.findIndex(l => l.id === this.state.currentLessonId);
        if (currentIndex !== -1 && currentIndex < allLessons.length - 1) {
            const next = allLessons[currentIndex + 1];
            // Switch level if needed
            if (HCData.beginner.find(l => l.id === next.id)) this.state.currentLevel = 'beginner';
            else if (HCData.intermediate.find(l => l.id === next.id)) this.state.currentLevel = 'intermediate';
            else this.state.currentLevel = 'advanced';
            document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
            const btn = document.querySelector(`.level-btn[data-level="${this.state.currentLevel}"]`);
            if (btn) btn.classList.add('active');
            this.loadLesson(next);
        } else {
            // Course Complete! Show Success
            this._showToast('🎉 CONGRATULATIONS! You have completed the HTML Mastery Course!', 'success');
            Confetti.burst('big');
            this.switchLevel('combat');
        }
    },
    launchCombatMode() {
        if (this._currentSelectedQuest) {
            localStorage.setItem('currentQuest', JSON.stringify(this._currentSelectedQuest));
        }
        window.location.href = 'combat.html';
    },
    prevLesson() {
        const allLessons = [...HCData.beginner, ...HCData.intermediate, ...HCData.advanced];
        const currentIndex = allLessons.findIndex(l => l.id === this.state.currentLessonId);
        if (currentIndex > 0) {
            const prev = allLessons[currentIndex - 1];
            if (HCData.beginner.find(l => l.id === prev.id)) this.state.currentLevel = 'beginner';
            else if (HCData.intermediate.find(l => l.id === prev.id)) this.state.currentLevel = 'intermediate';
            else this.state.currentLevel = 'advanced';
            document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
            const btn = document.querySelector(`.level-btn[data-level="${this.state.currentLevel}"]`);
            if (btn) btn.classList.add('active');
            this.loadLesson(prev);
        }
    },
    resetCode() {
        const lesson = this.getLessonById(this.state.currentLessonId);
        if (lesson && lesson.starterCode) {
            document.getElementById('code-editor').value = lesson.starterCode;
            this.runCode();
        }
    },
    showOverlay(xp) {
        const allLessons = [...HCData.beginner, ...HCData.intermediate, ...HCData.advanced];
        const currentIndex = allLessons.findIndex(l => l.id === this.state.currentLessonId);
        const isFinal = (currentIndex === allLessons.length - 1);

        document.getElementById('xp-amount').innerText = `+${xp} XP`;
        const titleEl = document.getElementById('xp-title');
        const btn = document.querySelector('#xp-overlay .btn');

        if (isFinal) {
            titleEl.innerText = "Course Fully Mastered! 🎉";
            btn.innerText = "Enter FINAL COMBAT mode →";
            btn.style.background = 'linear-gradient(135deg, #ef4444, #b91c1c)';
            btn.style.borderColor = '#ef4444';
            btn.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.4)';
        } else {
            titleEl.innerText = "Level Up!";
            btn.innerText = "Continue →";
            btn.style.background = '';
            btn.style.borderColor = '';
            btn.style.boxShadow = '';
        }

        document.getElementById('xp-overlay').classList.remove('hidden');
    },
    closeOverlay() {
        document.getElementById('xp-overlay').classList.add('hidden');
        this.goToNextLesson();
    },
    getLessonById(id) {
        const allLessons = [
            ...HCData.beginner,
            ...HCData.intermediate,
            ...HCData.advanced,
            ...HCData.combat.beginner,
            ...HCData.combat.intermediate,
            ...HCData.combat.advanced
        ];
        return allLessons.find((l) => l.id === id) || null;
    }
};
document.addEventListener('DOMContentLoaded', () => { HCApp.init(); });

/* ============================================================ */
/*  CatMascot — The Cool Cat Tutor                              */
/*  â€¢ Always visible in the bottom-right corner                 */
/*  â€¢ Auto-pops a clue every 45 seconds                         */
/*  â€¢ Click the cat to toggle bubble manually                   */
/*  â€¢ Clues update when a new lesson loads                      */
/* ============================================================ */
window.CatMascot = {
    visible: false,
    timer: null,

    genericClues: [
        "Psst… read the lesson text — the quiz answers are hiding in there! 🕵️",
        "Pro tip: Use the Code Editor to experiment freely. Nothing breaks! 💻",
        "Try the Drag & Drop tab after reading — then check your answer! 🖱️",
        "Every quiz answer is covered in the lesson. Read carefully! 📖",
        "Click 'Complete & Next' when you feel ready to move forward! ✅",
        "You can always come back to a lesson by clicking it in the sidebar. 🔄",
        "Good coders read docs. You're basically reading one right now! 😎",
        "Take your time. Speed is not the goal — understanding is! 🧠",
        "Headings and Paragraphs are the backbone of every webpage. 🧱",
    ],

    lessonClues: {
        b1: "HTML stands for HyperText Markup Language. Tim Berners-Lee made it! 🌐",
        b2: "DOCTYPE tells the browser to use Standards Mode. Body = visible content. 🏠",
        b3: "Only ONE h1 per page! Paragraphs add margins (whitespace) around them. 📝",
        b4: "<strong> has semantic importance. <del> makes strikethrough text. ✍️",
        b5: "The href attribute holds the URL. Use target='_blank' for a new tab! 🔗",
        b6: "img tags have no closing tag (void element)! Alt text is for accessibility. 🐱",
        b7: "|<ol> is a numbered list. <li> is the child of both ol and ul! 📋",
        b8: "|<tr> = Table Row. <th> = Table Header cell. Rows then cells! 📊",
        i1: "Use <article> for blog posts. The main benefit of semantics: SEO & Accessibility! 📰",
        i2: "POST is secure for passwords. Radio buttons let you pick ONLY ONE option! 🗳️",
        i3: "Always add the controls attribute to <video> so users can play it! 🎬",
        i4: "HTML entities start with & and end with ;. Use &lt; for < and &gt; for >. 💬",
        a9: "This is your capstone — make it yours! Start with the DOCTYPE declaration. ðŸŽ“",
    },

    init() {
        if (!document.getElementById('cat-mascot')) return;
        // First greeting after 3 seconds
        setTimeout(() => this.showBubble("Hey there, student! 😎 I'm your Cool Cat Tutor. Click me anytime for hints!"), 3000);

        // Auto-pop every 45 seconds
        this.timer = setInterval(() => {
            if (!this.visible) this.showRandomClue();
        }, 45000);
    },

    showRandomClue() {
        const currentId = HCApp.state.currentLessonId;
        const clue = (currentId && this.lessonClues[currentId])
            ? this.lessonClues[currentId]
            : this.genericClues[Math.floor(Math.random() * this.genericClues.length)];
        this.showBubble(clue);
        this.wiggle();
    },

    showBubble(text) {
        const bubble = document.getElementById('cat-bubble');
        const bubbleText = document.getElementById('cat-bubble-text');
        bubbleText.textContent = text;
        bubble.classList.remove('hidden');
        // Re-trigger animation
        bubble.style.animation = 'none';
        bubble.offsetHeight; // reflow
        bubble.style.animation = '';
        this.visible = true;

        // Auto-hide after 8 seconds
        clearTimeout(this._hideTimer);
        this._hideTimer = setTimeout(() => this.hideBubble(), 8000);
    },

    hideBubble() {
        document.getElementById('cat-bubble').classList.add('hidden');
        this.visible = false;
    },

    toggle() {
        this.wiggle();
        if (this.visible) {
            this.hideBubble();
        } else {
            this.showRandomClue();
        }
    },

    wiggle() {
        const img = document.getElementById('cat-img');
        img.classList.remove('wiggle');
        img.offsetHeight; // reflow
        img.classList.add('wiggle');
        setTimeout(() => img.classList.remove('wiggle'), 600);
    },

    // Called by HCApp when a new lesson loads
    onLessonChange(lessonId) {
        clearTimeout(this._hideTimer);
        this.hideBubble();
        // Show a lesson-specific clue after a short delay
        setTimeout(() => {
            const clue = this.lessonClues[lessonId];
            if (clue) { this.showBubble(clue); this.wiggle(); }
        }, 2000);
    }
};

document.addEventListener('DOMContentLoaded', () => { CatMascot.init(); });

/* ============================================================ */
/*  Confetti — Lightweight canvas particle burst                 */
/* ============================================================ */
const Confetti = {
    _canvas: null,
    _ctx: null,
    _particles: [],
    _raf: null,
    _colors: ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#38bdf8', '#a78bfa', '#34d399', '#fb923c'],

    _getCanvas() {
        if (!this._canvas) {
            this._canvas = document.createElement('canvas');
            this._canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:99999;';
            document.body.appendChild(this._canvas);
            this._ctx = this._canvas.getContext('2d');
        }
        this._canvas.width = window.innerWidth;
        this._canvas.height = window.innerHeight;
        return this._canvas;
    },

    burst(mode = 'small') {
        this._getCanvas();
        const count = mode === 'big' ? 120 : 60;
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = mode === 'big' ? (4 + Math.random() * 8) : (2 + Math.random() * 5);
            this._particles.push({
                x: cx, y: cy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - (mode === 'big' ? 6 : 3),
                size: 5 + Math.random() * 6,
                color: this._colors[Math.floor(Math.random() * this._colors.length)],
                alpha: 1,
                rotate: Math.random() * 360,
                rotateSpeed: (Math.random() - 0.5) * 8,
                shape: Math.random() > 0.5 ? 'rect' : 'circle',
                gravity: 0.25 + Math.random() * 0.15,
                life: 1,
                decay: 0.012 + Math.random() * 0.008
            });
        }
        if (!this._raf) this._animate();
    },

    _animate() {
        const ctx = this._ctx;
        ctx.clearRect(0, 0, this._canvas.width, this._canvas.height);
        this._particles = this._particles.filter(p => p.life > 0);
        this._particles.forEach(p => {
            p.vy += p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.rotate += p.rotateSpeed;
            p.life -= p.decay;
            p.alpha = Math.max(0, p.life);
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotate * Math.PI / 180);
            ctx.fillStyle = p.color;
            if (p.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
            }
            ctx.restore();
        });
        if (this._particles.length > 0) {
            this._raf = requestAnimationFrame(() => this._animate());
        } else {
            this._raf = null;
            ctx.clearRect(0, 0, this._canvas.width, this._canvas.height);
        }
    }
};

/* ============================================================ */
/*  DailyChallenge — Date-seeded, activity-aware daily task     */
/*  Changes every day at midnight. Picks from:                  */
/*  1. User's weakest topics (most wrong answers)               */
/*  2. Next un-completed lesson in current level                */
/*  3. A random lesson from all lessons (date-seeded fallback)  */
/* ============================================================ */
const DailyChallenge = {
    _lesson: null,
    _todayKey: null,

    /* Simple seeded pseudo-random from a string seed */
    _seededRandom(seed) {
        let h = 2166136261;
        for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
        h = h >>> 0;
        return (h % 10000) / 10000;
    },

    _getTodayKey() {
        if (typeof AuthSync !== 'undefined') return AuthSync.getTodayKey();
        if (window.NEXUSCore && window.NEXUSCore.getLocalTodayKey) {
            return window.NEXUSCore.getLocalTodayKey();
        }
        const d = new Date();
        return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    },

    _pickLesson() {
        const allLessons = [...HCData.beginner, ...HCData.intermediate, ...HCData.advanced];
        const todayKey = this._getTodayKey();

        // 1. Try user's weakest area (most quiz/drag errors today isn't tracked per-day,
        //    but weak_areas is accumulated — pick the top weak topic if it maps to a lesson)
        try {
            const weakData = JSON.parse(localStorage.getItem('nexus_weak_areas') || '{}');
            const weakEntries = Object.entries(weakData)
                .map(([title, counts]) => ({ title, total: (counts.quiz || 0) + (counts.drag || 0) }))
                .sort((a, b) => b.total - a.total);

            if (weakEntries.length > 0) {
                for (const entry of weakEntries) {
                    const match = allLessons.find(l => l.title === entry.title);
                    if (match) {
                        // Use as challenge once per day only if it wasn't completed
                        const completed = HCApp.state.completed || [];
                        if (!completed.includes(match.id)) {
                            return { lesson: match, reason: '🎯 Based on your weak areas', xp: 40 };
                        }
                    }
                }
            }
        } catch (e) { }

        // 2. Try next uncompleted lesson in current level
        const levelLessons = HCData[HCApp.state.currentLevel] || HCData.beginner;
        const nextUncompleted = levelLessons.find(l => !(HCApp.state.completed || []).includes(l.id));
        if (nextUncompleted) {
            return { lesson: nextUncompleted, reason: '📍 Next up in your level', xp: 30 };
        }

        // 3. Date-seeded random from all lessons (changes daily)
        const seed = todayKey + (HCApp.state.xp || 0).toString().slice(0, 2);
        const idx = Math.floor(this._seededRandom(seed) * allLessons.length);
        return { lesson: allLessons[idx], reason: '🎲 Today\'s random pick', xp: 25 };
    },

    _isCompletedToday() {
        const key = 'nexus_dc_' + this._getTodayKey();
        return !!localStorage.getItem(key);
    },

    _markCompletedToday(lessonId) {
        const key = 'nexus_dc_' + this._getTodayKey();
        localStorage.setItem(key, lessonId);
        /* Award bonus XP */
        if (typeof HCApp !== 'undefined') HCApp.addXP(15);
        this._render();
    },

    _startTimer() {
        const update = () => {
            const now = new Date();
            const midnight = new Date();
            midnight.setHours(24, 0, 0, 0);
            const diff = midnight - now;
            const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
            const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
            const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
            const el = document.getElementById('dc-timer');
            if (el) el.innerText = `${h}:${m}:${s}`;
        };
        update();
        setInterval(update, 1000);
    },

    _render() {
        if (!this._pick) return;
        const { lesson, reason, xp } = this._pick;
        const done = this._isCompletedToday();

        const pill = document.getElementById('dc-lesson-pill');
        const desc = document.getElementById('dc-desc');
        const xpEl = document.getElementById('dc-xp-reward');
        const badge = document.getElementById('dc-badge');
        const btn = document.getElementById('dc-start-btn');
        const btnText = document.getElementById('dc-btn-text');
        const card = document.getElementById('daily-challenge-card');

        if (pill) pill.innerText = lesson.title;
        if (desc) desc.innerText = reason + ' — complete the full lesson quiz to earn bonus XP!';
        if (xpEl) xpEl.innerHTML = `<i data-lucide="zap" style="width:11px;height:11px;"></i> +${xp + 15} XP`;

        if (done) {
            if (badge) { badge.innerText = 'Done!'; badge.style.background = 'rgba(16,185,129,0.2)'; badge.style.color = '#6ee7b7'; }
            if (btn) { btn.disabled = true; btn.style.opacity = '0.6'; }
            if (btnText) btnText.innerText = 'Completed Today!';
            if (card) card.classList.add('dc-done');
        } else {
            if (badge) { badge.innerText = 'Today'; badge.style.cssText = ''; }
            if (btn) { btn.disabled = false; btn.style.opacity = ''; }
            if (btnText) btnText.innerText = 'Start Challenge';
            if (card) card.classList.remove('dc-done');
        }

        if (typeof lucide !== 'undefined') lucide.createIcons();
    },

    start() {
        if (!this._pick) return;
        const { lesson } = this._pick;
        // Switch level as needed
        if (HCData.beginner.find(l => l.id === lesson.id)) HCApp.state.currentLevel = 'beginner';
        else if (HCData.intermediate.find(l => l.id === lesson.id)) HCApp.state.currentLevel = 'intermediate';
        else HCApp.state.currentLevel = 'advanced';
        document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
        const lvlBtn = document.querySelector(`.level-btn[data-level="${HCApp.state.currentLevel}"]`);
        if (lvlBtn) lvlBtn.classList.add('active');
        HCApp.renderSidebar();
        HCApp.loadLesson(lesson);
        // Hook into completeLesson: mark challenge done when this lesson is completed
        this._pendingLessonId = lesson.id;
    },

    /* Called from HCApp.completeLesson after the lesson is actually marked complete */
    onLessonComplete(lessonId) {
        if (this._pendingLessonId && this._pendingLessonId === lessonId && !this._isCompletedToday()) {
            this._markCompletedToday(lessonId);
            if (typeof triggerConfetti === 'function') triggerConfetti();
            HCApp._showToast('🏆 Daily Challenge complete! +15 bonus XP!', 'success');
        }
    },

    init() {
        if (!document.getElementById('daily-challenge-card')) return;
        this._todayKey = this._getTodayKey();
        this._pick = this._pickLesson();
        this._render();
        this._startTimer();
    }
};

document.addEventListener('DOMContentLoaded', () => { DailyChallenge.init(); });







