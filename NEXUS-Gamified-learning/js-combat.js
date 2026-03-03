const JsCombat = {
    levels: {
        beginner: [
            {
                q: "Declare score as a mutable variable initialized to 0.",
                code: "const score = ;",
                check: (c) => /let\s+score\s*=\s*0\s*;?/i.test(c)
            },
            {
                q: "Fix the if statement syntax so it runs correctly.",
                code: "if score > 5 {\n  console.log('high');\n}",
                check: (c) => /if\s*\(\s*score\s*>\s*5\s*\)\s*\{/i.test(c)
            },
            {
                q: "Write a for loop from 0 to 4.",
                code: "for i = 0; i < 5; i++ {\n  console.log(i)\n}",
                check: (c) => /for\s*\(\s*let\s+i\s*=\s*0\s*;\s*i\s*<\s*5\s*;\s*i\+\+\s*\)\s*\{/i.test(c)
            },
            {
                q: "Create a function called add that returns a + b.",
                code: "function add(a,b) {\n  a + b;\n}",
                check: (c) => /function\s+add\s*\(\s*a\s*,\s*b\s*\)\s*\{[\s\S]*return\s+a\s*\+\s*b\s*;?/i.test(c)
            },
            {
                q: "Fix object syntax and assign a name property.",
                code: "const user = [ name: 'Nexus' ];",
                check: (c) => /const\s+user\s*=\s*\{\s*name\s*:\s*['"]nexus['"]/i.test(c)
            }
        ],
        intermediate: [
            {
                q: "Use array destructuring to get first and second from nums.",
                code: "const nums = [10,20,30];\nconst first = nums[0];\nconst second = nums[1];",
                check: (c) => /\[\s*first\s*,\s*second\s*\]\s*=\s*nums/i.test(c)
            },
            {
                q: "Use spread to clone items into copy.",
                code: "const items = [1,2,3];\nconst copy = items;",
                check: (c) => /const\s+copy\s*=\s*\[\s*\.\.\.\s*items\s*\]\s*;?/i.test(c)
            },
            {
                q: "Attach click listener correctly to btn.",
                code: "btn.addEventListener('click', handleClick());",
                check: (c) => /btn\.addEventListener\(\s*['"]click['"]\s*,\s*handleClick\s*\)/i.test(c)
            },
            {
                q: "Wrap risky JSON parse in try/catch.",
                code: "const data = JSON.parse(raw);",
                check: (c) => /try\s*\{[\s\S]*JSON\.parse\(\s*raw\s*\)[\s\S]*\}\s*catch\s*\(/i.test(c)
            },
            {
                q: "Fetch and await JSON response inside async function.",
                code: "function load() {\n  const r = fetch('/api');\n  const data = r.json();\n}",
                check: (c) => /async\s+function\s+load\s*\(\)\s*\{[\s\S]*await\s+fetch\(/i.test(c) && /await\s+r\.json\(/i.test(c)
            }
        ],
        advanced: [
            {
                q: "Return a closure that increments count.",
                code: "function counter() {\n  let count = 0;\n}",
                check: (c) => /function\s+counter\s*\(\)\s*\{[\s\S]*return\s+function|\=\>\s*\+\+count/i.test(c)
            },
            {
                q: "Convert constructor pattern to class User with constructor(name).",
                code: "function User(name) {\n  this.name = name;\n}",
                check: (c) => /class\s+User\s*\{[\s\S]*constructor\s*\(\s*name\s*\)/i.test(c)
            },
            {
                q: "Export a function named formatScore from a module.",
                code: "function formatScore(n) {\n  return `Score: ${n}`;\n}",
                check: (c) => /export\s+function\s+formatScore\s*\(/i.test(c)
            },
            {
                q: "Queue a microtask with Promise.resolve().then(...).",
                code: "setTimeout(() => console.log('task'), 0);",
                check: (c) => /Promise\.resolve\(\)\.then\(/i.test(c)
            },
            {
                q: "Memoize fibonacci with a Map cache lookup before recursion.",
                code: "function fib(n) {\n  if (n < 2) return n;\n  return fib(n-1) + fib(n-2);\n}",
                check: (c) => /new\s+Map\(/i.test(c) && /cache\.has\(\s*n\s*\)/i.test(c) && /cache\.set\(\s*n\s*,/i.test(c)
            }
        ]
    },

    state: {},

    init() {
        this.resetState("beginner");
        this.bindEvents();
        this.loadScenario();
        this.startTimer();
    },

    resetState(level) {
        this.state = {
            level,
            currentScenario: 0,
            playerHP: 100,
            enemyHP: 100,
            xp: 0,
            combo: 0,
            timeLeft: 90,
            attempts: 0,
            correct: 0,
            gameEnded: false
        };
    },

    bindEvents() {
        document.getElementById("combat-submit-btn").onclick = () => this.handleAttack();
        document.getElementById("combat-next-btn").onclick = () => this.nextScenario();
        document.getElementById("combat-restart-btn").onclick = () => this.restartLevel();
        document.querySelectorAll(".level-btn").forEach((btn) => {
            btn.addEventListener("click", () => this.switchLevel(btn.dataset.level));
        });
    },

    switchLevel(level) {
        if (!this.levels[level]) return;
        this.resetState(level);
        document.getElementById("combat-modal-overlay").classList.add("hidden");
        document.querySelectorAll(".level-btn").forEach((b) => b.classList.toggle("active", b.dataset.level === level));
        document.getElementById("difficulty-badge").innerText = level.toUpperCase();
        document.getElementById("combat-timer").classList.remove("critical");
        this.loadScenario();
        this.updateUI();
        this.startTimer();
    },

    restartLevel() {
        this.switchLevel(this.state.level);
    },

    currentChallenges() {
        return this.levels[this.state.level];
    },

    loadScenario() {
        const challenges = this.currentChallenges();
        const scenario = challenges[this.state.currentScenario];
        if (!scenario) return;
        document.getElementById("challenge-question").innerText = scenario.q;
        document.getElementById("combat-code-editor").value = scenario.code;
        document.getElementById("challenge-meta").innerText = `SCENARIO ${this.state.currentScenario + 1} / ${challenges.length}`;
        document.getElementById("combat-next-btn").classList.add("hidden");
        document.getElementById("combat-submit-btn").classList.remove("hidden");
        document.getElementById("feedback-msg").innerText = "";
        document.getElementById("editor-status").innerText = "READY";
    },

    handleAttack() {
        if (this.state.gameEnded) return;
        const scenario = this.currentChallenges()[this.state.currentScenario];
        const code = document.getElementById("combat-code-editor").value;
        this.state.attempts += 1;

        if (scenario.check(code)) {
            this.state.correct += 1;
            this.state.combo += 1;
            this.state.xp += 20 * this.state.combo;
            this.state.enemyHP = Math.max(0, this.state.enemyHP - 20);
            this.showFeedback("CRITICAL HIT!", "success");
            this.spawnDamage(true, 20);
            document.getElementById("editor-status").innerText = "PATCHED";
            this.updateUI();

            if (this.state.enemyHP <= 0 || this.state.currentScenario === this.currentChallenges().length - 1) {
                this.endGame(true);
            } else {
                document.getElementById("combat-submit-btn").classList.add("hidden");
                document.getElementById("combat-next-btn").classList.remove("hidden");
            }
        } else {
            this.state.combo = 0;
            this.state.playerHP = Math.max(0, this.state.playerHP - 10);
            this.showFeedback("RECOIL! FIX AGAIN.", "error");
            this.spawnDamage(false, 10);
            document.getElementById("editor-status").innerText = "ERROR";
            this.updateUI();
            if (this.state.playerHP <= 0) this.endGame(false);
        }
    },

    nextScenario() {
        this.state.currentScenario += 1;
        if (this.state.currentScenario < this.currentChallenges().length) this.loadScenario();
        else this.endGame(true);
    },

    updateUI() {
        document.getElementById("player-hp-fill").style.width = `${this.state.playerHP}%`;
        document.getElementById("enemy-hp-fill").style.width = `${this.state.enemyHP}%`;
        document.getElementById("player-hp-text").innerText = `${this.state.playerHP}/100`;
        document.getElementById("enemy-hp-text").innerText = `${this.state.enemyHP}/100`;
        document.getElementById("combat-xp").innerText = this.state.xp;
        const comboBadge = document.getElementById("combo-badge");
        if (this.state.combo > 1) {
            comboBadge.classList.remove("combo-hidden");
            document.getElementById("combo-multiplier").innerText = this.state.combo;
        } else {
            comboBadge.classList.add("combo-hidden");
        }
    },

    showFeedback(msg, type) {
        const el = document.getElementById("feedback-msg");
        el.innerText = msg;
        el.style.color = type === "success" ? "var(--success)" : "var(--danger)";
    },

    spawnDamage(isEnemy, amount) {
        const parent = document.getElementById(isEnemy ? "enemy-damage-pos" : "player-damage-pos");
        const dmg = document.createElement("div");
        dmg.className = "damage-num";
        dmg.innerText = `-${amount}`;
        dmg.style.left = `${Math.random() * 40 - 20}px`;
        dmg.style.color = isEnemy ? "var(--danger)" : "var(--accent-pink)";
        parent.appendChild(dmg);
        setTimeout(() => dmg.remove(), 1000);
        const arena = document.querySelector(".combat-arena");
        arena.classList.add("shake");
        setTimeout(() => arena.classList.remove("shake"), 350);
    },

    startTimer() {
        if (this._timer) clearInterval(this._timer);
        this._timer = setInterval(() => {
            if (this.state.gameEnded) {
                clearInterval(this._timer);
                return;
            }
            this.state.timeLeft -= 1;
            document.getElementById("combat-timer").innerText = this.state.timeLeft;
            if (this.state.timeLeft <= 10) document.getElementById("combat-timer").classList.add("critical");
            if (this.state.timeLeft <= 0) {
                clearInterval(this._timer);
                this.endGame(false);
            }
        }, 1000);
    },

    endGame(won) {
        this.state.gameEnded = true;
        if (this._timer) clearInterval(this._timer);
        document.getElementById("combat-modal-overlay").classList.remove("hidden");
        document.getElementById("modal-title").innerText = won ? "QUEST COMPLETED" : "QUEST FAILED";
        document.getElementById("modal-title").style.color = won ? "var(--success)" : "var(--danger)";
        document.getElementById("final-xp").innerText = this.state.xp;
        const accuracy = this.state.attempts ? Math.round((this.state.correct / this.state.attempts) * 100) : 0;
        document.getElementById("final-accuracy").innerText = `${accuracy}%`;
        let rank = "F";
        if (won) {
            if (accuracy >= 90) rank = "S";
            else if (accuracy >= 75) rank = "A";
            else if (accuracy >= 60) rank = "B";
            else rank = "C";
        }
        document.getElementById("final-rank").innerText = rank;
    }
};

window.initCombat = () => JsCombat.init();
