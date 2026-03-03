/**
 * CODE COMBAT - Game Logic
 */

const CombatGame = {
    state: {
        currentScenario: 0,
        playerHP: 100,
        enemyHP: 100,
        score: 0,
        xp: 0,
        timeLeft: 60,
        combo: 0,
        timerActive: false,
        gameEnded: false
    },

    challenges: [], // Loaded dynamically
    questInfo: null,

    init() {
        this.loadCombatData();
        this.bindEvents();
        this.loadScenario();
        this.startTimer();
    },

    loadCombatData() {
        const savedQuest = JSON.parse(localStorage.getItem('currentQuest'));
        if (savedQuest && typeof HCData !== 'undefined') {
            // Find the original quest in HCData to recover functions
            let found = null;
            for (const level in HCData.combat) {
                const q = HCData.combat[level].find(q => q.id === savedQuest.id);
                if (q) { found = q; break; }
            }

            if (found) {
                this.challenges = found.challenges;
                this.questInfo = found;
                // Update UI with quest details
                const titleEl = document.querySelector('.top-bar-left h1');
                if (titleEl) titleEl.innerText = found.title;
            }
        }

        // Fallback if none found or error
        if (this.challenges.length === 0) {
            this.challenges = [
                {
                    q: "The system is entering an unstable state. Repair the closing head tag.",
                    code: "<head>",
                    check: (c) => c.trim().toLowerCase() === "</head>"
                }
            ];
        }
    },

    bindEvents() {
        document.getElementById('combat-submit-btn').onclick = () => this.handleAttack();
        document.getElementById('combat-next-btn').onclick = () => this.nextScenario();
        document.getElementById('combat-restart-btn').onclick = () => window.location.reload();
    },

    loadScenario() {
        if (!this.challenges[this.state.currentScenario]) return;
        const scenario = this.challenges[this.state.currentScenario];
        document.getElementById('challenge-question').innerText = scenario.q;
        document.getElementById('combat-code-editor').value = scenario.code;
        document.getElementById('challenge-meta').innerText = `SCENARIO ${this.state.currentScenario + 1} / ${this.challenges.length}`;
        document.getElementById('combat-next-btn').classList.add('hidden');
        document.getElementById('combat-submit-btn').classList.remove('hidden');
        document.getElementById('feedback-msg').innerText = '';
    },

    handleAttack() {
        if (this.state.gameEnded) return;

        const code = document.getElementById('combat-code-editor').value;
        const scenario = this.challenges[this.state.currentScenario];

        if (scenario.check(code)) {
            this.state.combo++;
            this.state.xp += 20 * this.state.combo;
            this.state.enemyHP -= 20;
            this.showFeedback("CRITICAL HIT!", "success");
            this.spawnDamage(true, 20);
            this.updateUI();

            if (this.state.enemyHP <= 0) {
                this.endGame(true);
            } else {
                document.getElementById('combat-submit-btn').classList.add('hidden');
                document.getElementById('combat-next-btn').classList.remove('hidden');
            }
        } else {
            this.state.combo = 0;
            this.state.playerHP -= 10;
            this.showFeedback("RECOIL! MISS!", "error");
            this.spawnDamage(false, 10);
            this.updateUI();

            if (this.state.playerHP <= 0) {
                this.endGame(false);
            }
        }
    },

    nextScenario() {
        this.state.currentScenario++;
        if (this.state.currentScenario < this.challenges.length) {
            this.loadScenario();
        } else {
            this.endGame(true);
        }
    },

    updateUI() {
        document.getElementById('player-hp-fill').style.width = `${this.state.playerHP}%`;
        document.getElementById('enemy-hp-fill').style.width = `${this.state.enemyHP}%`;
        document.getElementById('player-hp-text').innerText = `${this.state.playerHP}/100`;
        document.getElementById('enemy-hp-text').innerText = `${this.state.enemyHP}/100`;
        document.getElementById('combat-xp').innerText = this.state.xp;

        const comboBadge = document.getElementById('combo-badge');
        if (this.state.combo > 1) {
            comboBadge.classList.remove('combo-hidden');
            document.getElementById('combo-multiplier').innerText = this.state.combo;
        } else {
            comboBadge.classList.add('combo-hidden');
        }
    },

    showFeedback(msg, type) {
        const el = document.getElementById('feedback-msg');
        el.innerText = msg;
        el.style.color = type === 'success' ? 'var(--success)' : 'var(--danger)';
    },

    spawnDamage(isEnemy, amount) {
        const target = isEnemy ? 'enemy-damage-pos' : 'player-damage-pos';
        const parent = document.getElementById(target);
        const dmg = document.createElement('div');
        dmg.className = 'damage-num';
        dmg.innerText = `-${amount}`;
        dmg.style.left = `${Math.random() * 40 - 20}px`;
        dmg.style.color = isEnemy ? 'var(--danger)' : 'var(--accent-pink)';
        parent.appendChild(dmg);
        setTimeout(() => dmg.remove(), 1000);

        const arena = document.querySelector('.combat-arena');
        arena.classList.add('shake');
        setTimeout(() => arena.classList.remove('shake'), 400);
    },

    startTimer() {
        this.state.timerActive = true;
        const timerInterval = setInterval(() => {
            if (this.state.gameEnded) {
                clearInterval(timerInterval);
                return;
            }
            this.state.timeLeft--;
            document.getElementById('combat-timer').innerText = this.state.timeLeft;

            if (this.state.timeLeft <= 10) {
                document.getElementById('combat-timer').classList.add('critical');
            }

            if (this.state.timeLeft <= 0) {
                clearInterval(timerInterval);
                this.endGame(false);
            }
        }, 1000);
    },

    endGame(won) {
        this.state.gameEnded = true;
        document.getElementById('combat-modal-overlay').classList.remove('hidden');
        document.getElementById('modal-title').innerText = won ? "QUEST COMPLETED" : "QUEST FAILED";
        document.getElementById('modal-title').style.color = won ? "var(--success)" : "var(--danger)";
        document.getElementById('final-xp').innerText = this.state.xp;

        const accuracy = Math.round((this.state.currentScenario / this.challenges.length) * 100);
        document.getElementById('final-accuracy').innerText = `${accuracy}%`;

        let rank = 'F';
        if (won) {
            if (accuracy >= 90) rank = 'S';
            else if (accuracy >= 75) rank = 'A';
            else if (accuracy >= 60) rank = 'B';
            else rank = 'C';

            // Award XP to persistent state if HCApp is available
            if (typeof HCApp !== 'undefined') {
                const bonusXP = this.questInfo ? this.questInfo.xp : 0;
                HCApp.addXP(this.state.xp + bonusXP);
                HCApp.saveState();
            }
        }
        document.getElementById('final-rank').innerText = rank;
    }
};

window.initCombat = () => CombatGame.init();
