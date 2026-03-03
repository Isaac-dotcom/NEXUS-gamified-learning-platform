const CssCombat = {
    levels: {
        beginner: [
            {
                q: "Fix the class selector typo so it targets .button.",
                code: ".buton {\n  color: white;\n}",
                check: (c) => /\.button\s*\{/.test(c)
            },
            {
                q: "Set the button text color to white using the correct property.",
                code: ".button {\n  text-color: white;\n}",
                check: (c) => /color\s*:\s*white\s*;?/i.test(c)
            },
            {
                q: "Apply 16px padding to all sides.",
                code: ".card {\n  padding: 16;\n}",
                check: (c) => /padding\s*:\s*16px\s*;?/i.test(c)
            },
            {
                q: "Add rounded corners of 10px.",
                code: ".card {\n  border-round: 10px;\n}",
                check: (c) => /border-radius\s*:\s*10px\s*;?/i.test(c)
            },
            {
                q: "Use the correct hover selector for .button.",
                code: ".button.hover {\n  opacity: 0.9;\n}",
                check: (c) => /\.button:hover\s*\{/.test(c)
            }
        ],
        intermediate: [
            {
                q: "Make the container a flex row.",
                code: ".container {\n  display: block;\n}",
                check: (c) => /display\s*:\s*flex\s*;?/i.test(c)
            },
            {
                q: "Center items on the cross axis.",
                code: ".container {\n  display: flex;\n  align: center;\n}",
                check: (c) => /align-items\s*:\s*center\s*;?/i.test(c)
            },
            {
                q: "Create 3 equal columns with CSS Grid.",
                code: ".grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}",
                check: (c) => /grid-template-columns\s*:\s*repeat\(\s*3\s*,\s*1fr\s*\)\s*;?/i.test(c) || /grid-template-columns\s*:\s*1fr\s+1fr\s+1fr\s*;?/i.test(c)
            },
            {
                q: "Add a media query for max-width 768px.",
                code: ".card {\n  width: 50%;\n}",
                check: (c) => /@media\s*\(\s*max-width\s*:\s*768px\s*\)/i.test(c)
            },
            {
                q: "Use box-sizing so width calculations include padding and border.",
                code: "* {\n  box-sizing: content-box;\n}",
                check: (c) => /box-sizing\s*:\s*border-box\s*;?/i.test(c)
            }
        ],
        advanced: [
            {
                q: "Create a reusable primary color variable in :root.",
                code: ".button {\n  color: #2563eb;\n}",
                check: (c) => /:root\s*\{[\s\S]*--primary/i.test(c)
            },
            {
                q: "Apply the variable with var(--primary) on .button color.",
                code: ":root {\n  --primary: #2563eb;\n}\n.button {\n  color: #2563eb;\n}",
                check: (c) => /color\s*:\s*var\(\s*--primary\s*\)\s*;?/i.test(c)
            },
            {
                q: "Add a smooth transform transition of 0.2s ease.",
                code: ".card {\n  transition: color 1s linear;\n}",
                check: (c) => /transition\s*:\s*transform\s*0\.2s\s*ease\s*;?/i.test(c)
            },
            {
                q: "Ensure keyboard users see focus ring with :focus-visible.",
                code: ".btn:focus {\n  outline: none;\n}",
                check: (c) => /:focus-visible\s*\{[\s\S]*outline/i.test(c)
            },
            {
                q: "Set a modern clamp font size on h1.",
                code: "h1 {\n  font-size: 32px;\n}",
                check: (c) => /font-size\s*:\s*clamp\(/i.test(c)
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

window.initCombat = () => CssCombat.init();
