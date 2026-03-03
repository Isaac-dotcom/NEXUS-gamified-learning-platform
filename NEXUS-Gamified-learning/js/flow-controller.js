const FlowController = {
    levels: [
        {
            id: 1,
            title: "Level 1 - Straight Flow",
            objective: "Get the drone to the target in 3 steps.",
            baseXP: 50,
            commands: ["Power On Drone", "Open Gate", "Move to Target"],
            slots: 3,
            initialState: () => ({
                power: false,
                gateOpen: false,
                atTarget: false,
                storageUnlocked: false,
                storageOpen: false,
                coreCollected: false,
                atBase: false,
                coolingOn: false,
                beamOn: false,
                coreTransferred: false
            }),
            apply(scene, cmd) {
                if (cmd === "Power On Drone") {
                    scene.power = true;
                    return { ok: true, text: "Power online. Systems are ready." };
                }
                if (cmd === "Open Gate") {
                    if (!scene.power) return { ok: false, why: "Gate cannot open because power is still off." };
                    scene.gateOpen = true;
                    return { ok: true, text: "Gate opened successfully." };
                }
                if (cmd === "Move to Target") {
                    if (!scene.gateOpen) return { ok: false, why: "Movement blocked. Gate is closed." };
                    scene.atTarget = true;
                    return { ok: true, text: "Drone reached the target zone." };
                }
                return { ok: false, why: "Unknown action." };
            },
            completed(scene) {
                return scene.atTarget;
            }
        },
        {
            id: 2,
            title: "Level 2 - Dependency Flow",
            objective: "Collect the core, then return to base.",
            baseXP: 80,
            commands: [
                "Power On Drone",
                "Unlock Storage",
                "Open Storage Door",
                "Pick Up Core",
                "Return to Base"
            ],
            slots: 5,
            initialState: () => ({
                power: false,
                gateOpen: false,
                atTarget: false,
                storageUnlocked: false,
                storageOpen: false,
                coreCollected: false,
                atBase: false,
                coolingOn: false,
                beamOn: false,
                coreTransferred: false
            }),
            apply(scene, cmd) {
                if (cmd === "Power On Drone") {
                    scene.power = true;
                    return { ok: true, text: "Power online. Storage systems can respond." };
                }
                if (cmd === "Unlock Storage") {
                    if (!scene.power) return { ok: false, why: "Storage controls are offline. Turn power on first." };
                    scene.storageUnlocked = true;
                    return { ok: true, text: "Storage lock disengaged." };
                }
                if (cmd === "Open Storage Door") {
                    if (!scene.storageUnlocked) return { ok: false, why: "Door is still locked. Unlock storage first." };
                    scene.storageOpen = true;
                    return { ok: true, text: "Storage door opened." };
                }
                if (cmd === "Pick Up Core") {
                    if (!scene.storageOpen) return { ok: false, why: "Core is unreachable because storage door is closed." };
                    scene.coreCollected = true;
                    return { ok: true, text: "Core secured." };
                }
                if (cmd === "Return to Base") {
                    if (!scene.coreCollected) return { ok: false, why: "Mission incomplete. Core has not been collected." };
                    scene.atBase = true;
                    return { ok: true, text: "Drone returned to base with payload." };
                }
                return { ok: false, why: "Unknown action." };
            },
            completed(scene) {
                return scene.atBase && scene.coreCollected;
            }
        },
        {
            id: 3,
            title: "Level 3 - Setup, Action, Cleanup",
            objective: "Run full flow: setup -> action -> cleanup.",
            baseXP: 120,
            commands: [
                "Start Cooling System",
                "Activate Transfer Beam",
                "Transfer Core",
                "Shut Down Transfer Beam",
                "Stop Cooling System"
            ],
            slots: 5,
            initialState: () => ({
                power: false,
                gateOpen: false,
                atTarget: false,
                storageUnlocked: false,
                storageOpen: false,
                coreCollected: false,
                atBase: false,
                coolingOn: false,
                beamOn: false,
                coreTransferred: false
            }),
            apply(scene, cmd) {
                if (cmd === "Start Cooling System") {
                    scene.coolingOn = true;
                    return { ok: true, text: "Cooling system stabilized." };
                }
                if (cmd === "Activate Transfer Beam") {
                    if (!scene.coolingOn) return { ok: false, why: "Beam activation blocked. Cooling must start first." };
                    scene.beamOn = true;
                    return { ok: true, text: "Transfer beam activated." };
                }
                if (cmd === "Transfer Core") {
                    if (!scene.beamOn) return { ok: false, why: "Transfer cannot run. Beam is not active." };
                    scene.coreTransferred = true;
                    return { ok: true, text: "Core transfer completed." };
                }
                if (cmd === "Shut Down Transfer Beam") {
                    if (!scene.coreTransferred) return { ok: false, why: "Beam cannot shut down yet. Transfer has not completed." };
                    scene.beamOn = false;
                    return { ok: true, text: "Transfer beam safely shut down." };
                }
                if (cmd === "Stop Cooling System") {
                    if (scene.beamOn) return { ok: false, why: "Cooling cannot stop while beam is still active." };
                    if (!scene.coreTransferred) return { ok: false, why: "Cooling stop blocked. Action phase is incomplete." };
                    scene.coolingOn = false;
                    return { ok: true, text: "Cleanup complete. System returned to safe state." };
                }
                return { ok: false, why: "Unknown action." };
            },
            completed(scene) {
                return scene.coreTransferred && !scene.beamOn && !scene.coolingOn;
            }
        }
    ],
    state: {
        levelIndex: 0,
        stack: [],
        scene: null,
        currentStep: 0,
        running: false,
        levelPassed: false,
        accuracy: 100,
        stability: 100,
        totalXP: 0
    },
    els: {},

    init() {
        this.cacheEls();
        this.bindEvents();
        this.loadLevel(0);
        this.restoreProgress();
        this.syncHUD();
        this.initHelper();
    },

    initHelper() {
        this.state.hintIndex = 0;
        this.helperHints = {
            0: [
                "execution flows strictly from Step 1 to Step 3. You can't open a gate if the drone has no power!",
                "Look at the scene rows. If it says OFF, you likely need a command to turn it ON first.",
                "Order matters! Drag 'Power On' to Step 1."
            ],
            1: [
                "This mission has dependencies. You need to unlock before you can open.",
                "The core is inside the storage. Sequence: Power -> Unlock -> Open -> Pick Up.",
                "Don't forget to return to base after you have the core!"
            ],
            2: [
                "Setup, Action, Cleanup. This is a common pattern in computing.",
                "Cooling must be running BEFORE the beam can activate.",
                "Cleanup means turning things OFF in the reverse order of setup."
            ]
        };
        setTimeout(() => {
            this.showBubble("I'm your Flow Guide! Execution order is the secret to stable systems. Node to top to bottom!", 5000);
        }, 1000);
    },

    toggleHelper(open) {
        this.els.helperPanel.classList.toggle("open", open);
        if (open) this.hideBubble();
    },

    showBubble(text, duration = null) {
        this.els.bubbleText.innerHTML = text;
        this.els.chatBubble.classList.add("visible");
        this.els.helperToggle.classList.add("talking");

        if (!this.els.chatBubble.querySelector(".bubble-close")) {
            const close = document.createElement("button");
            close.className = "bubble-close";
            close.innerHTML = "&times;";
            close.onclick = (e) => { e.stopPropagation(); this.hideBubble(); };
            this.els.chatBubble.appendChild(close);
        }

        if (this.bubbleTimeout) clearTimeout(this.bubbleTimeout);
        if (duration) {
            this.bubbleTimeout = setTimeout(() => this.hideBubble(), duration);
        }
        setTimeout(() => this.els.helperToggle.classList.remove("talking"), 2000);
    },

    hideBubble() {
        this.els.chatBubble.classList.remove("visible");
        this.els.helperToggle.classList.remove("talking");
    },

    giveHint() {
        const hints = this.helperHints[this.state.levelIndex];
        const msg = hints[this.state.hintIndex % hints.length];
        this.els.helperHint.innerHTML = `<strong>Hint:</strong> ${msg}`;
        this.state.hintIndex++;
    },

    showWhy() {
        const explanations = [
            "<strong>Why?</strong> In programming, instructions must follow a logical sequence. You can't use a variable before it exists!",
            "<strong>Why?</strong> Flow control handles complex states. It ensures safety by checking if the 'Unlock' happened before 'Open'.",
            "<strong>Why?</strong> Proper 'Cleanup' prevents memory leaks and system crashes in real applications. We always return to a safe state."
        ];
        this.els.helperHint.innerHTML = explanations[this.state.levelIndex];
    },

    cacheEls() {
        this.els.bank = document.getElementById("command-bank");
        this.els.stack = document.getElementById("execution-stack");
        this.els.levelLabel = document.getElementById("level-label");
        this.els.currentStep = document.getElementById("current-step");
        this.els.accuracy = document.getElementById("accuracy-score");
        this.els.stabilityFill = document.getElementById("stability-fill");
        this.els.stabilityText = document.getElementById("stability-text");
        this.els.feedback = document.getElementById("feedback-box");
        this.els.objective = document.getElementById("level-objective");
        this.els.totalXP = document.getElementById("total-xp");
        this.els.nextLevelBtn = document.getElementById("next-level-btn");
        this.els.prevLevelBtn = document.getElementById("prev-level-btn");
        this.els.runBtn = document.getElementById("run-btn");
        this.els.stepBtn = document.getElementById("step-btn");
        this.els.restartBtn = document.getElementById("restart-btn");
        this.els.clearBtn = document.getElementById("clear-btn");
        this.els.scenePower = document.getElementById("scene-power");
        this.els.sceneGate = document.getElementById("scene-gate");
        this.els.sceneStorage = document.getElementById("scene-storage");
        this.els.sceneCore = document.getElementById("scene-core");
        this.els.sceneCooling = document.getElementById("scene-cooling");
        this.els.sceneBeam = document.getElementById("scene-beam");
        this.els.helperToggle = document.getElementById("helper-toggle");
        this.els.helperPanel = document.getElementById("helper-panel");
        this.els.helperClose = document.getElementById("helper-close");
        this.els.helperHint = document.getElementById("helper-hint");
        this.els.helperHintBtn = document.getElementById("helper-hint-btn");
        this.els.helperWhyBtn = document.getElementById("helper-why-btn");
        this.els.chatBubble = document.getElementById("fc-chat-bubble");
        this.els.bubbleText = document.getElementById("bubble-text");
        this.els.mascotImg = document.getElementById("mascot-img");
    },

    bindEvents() {
        this.els.runBtn.addEventListener("click", () => this.runAll());
        this.els.stepBtn.addEventListener("click", () => this.stepOnce());
        this.els.restartBtn.addEventListener("click", () => this.restartRun());
        this.els.clearBtn.addEventListener("click", () => this.clearStack());
        this.els.nextLevelBtn.addEventListener("click", () => this.nextLevel());
        this.els.prevLevelBtn.addEventListener("click", () => this.prevLevel());

        this.els.helperToggle.addEventListener("click", () => this.toggleHelper(true));
        this.els.helperClose.addEventListener("click", () => this.toggleHelper(false));
        this.els.helperHintBtn.addEventListener("click", () => this.giveHint());
        this.els.helperWhyBtn.addEventListener("click", () => this.showWhy());

        this.els.chatBubble.addEventListener("click", (e) => {
            if (e.target.closest(".bubble-close")) this.hideBubble();
        });
    },

    get level() {
        return this.levels[this.state.levelIndex];
    },

    loadLevel(index) {
        this.state.levelIndex = index;
        this.state.stack = Array(this.level.slots).fill(null);
        this.state.scene = this.level.initialState();
        this.state.currentStep = 0;
        this.state.levelPassed = false;
        this.state.accuracy = 100;
        this.state.stability = 100;
        this.renderBank();
        this.renderStack();
        this.renderScene();
        this.setFeedback(`${this.level.title}: ${this.level.objective}`, "info");
        this.syncHUD();
        this.els.nextLevelBtn.disabled = true;
    },

    renderBank() {
        this.els.bank.innerHTML = "";
        const shuffledCommands = this.shuffle([...this.level.commands]);
        shuffledCommands.forEach((cmd) => {
            const card = document.createElement("div");
            card.className = "command-card";
            card.textContent = cmd;
            card.draggable = true;
            card.dataset.command = cmd;
            card.addEventListener("dragstart", (e) => {
                card.classList.add("dragging");
                e.dataTransfer.setData("text/plain", JSON.stringify({ from: "bank", cmd }));
            });
            card.addEventListener("dragend", () => card.classList.remove("dragging"));
            this.els.bank.appendChild(card);
        });
    },

    shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    },

    renderStack() {
        this.els.stack.innerHTML = "";
        this.state.stack.forEach((cmd, idx) => {
            const row = document.createElement("div");
            row.className = "stack-row";
            row.dataset.index = idx;
            row.innerHTML = `
                <span class="step-label">Step ${idx + 1}</span>
                <span class="pointer">></span>
            `;

            row.addEventListener("dragover", (e) => e.preventDefault());
            row.addEventListener("drop", (e) => {
                e.preventDefault();
                const data = JSON.parse(e.dataTransfer.getData("text/plain"));
                if (data.from === "bank") {
                    this.state.stack[idx] = data.cmd;
                } else if (data.from === "stack") {
                    const fromIndex = data.index;
                    const temp = this.state.stack[idx];
                    this.state.stack[idx] = this.state.stack[fromIndex];
                    this.state.stack[fromIndex] = temp;
                }
                this.renderStack();
            });

            if (cmd) {
                const cmdEl = document.createElement("div");
                cmdEl.className = "stack-command";
                cmdEl.draggable = true;
                cmdEl.innerHTML = `<span>${cmd}</span><button class="remove-cmd" title="Remove">x</button>`;
                cmdEl.addEventListener("dragstart", (e) => {
                    cmdEl.classList.add("dragging");
                    e.dataTransfer.setData("text/plain", JSON.stringify({ from: "stack", index: idx }));
                });
                cmdEl.addEventListener("dragend", () => cmdEl.classList.remove("dragging"));
                cmdEl.querySelector(".remove-cmd").addEventListener("click", () => {
                    this.state.stack[idx] = null;
                    this.renderStack();
                });
                row.appendChild(cmdEl);
            } else {
                const empty = document.createElement("div");
                empty.className = "empty-slot";
                empty.textContent = "Drop command";
                row.appendChild(empty);
            }
            this.els.stack.appendChild(row);
        });
    },

    renderScene() {
        const s = this.state.scene;
        this.els.scenePower.textContent = s.power ? "ON" : "OFF";
        this.els.sceneGate.textContent = s.gateOpen ? "OPEN" : "CLOSED";
        this.els.sceneStorage.textContent = s.storageOpen ? "OPEN" : (s.storageUnlocked ? "UNLOCKED" : "LOCKED");
        this.els.sceneCore.textContent = s.coreCollected ? "COLLECTED" : (s.coreTransferred ? "TRANSFERRED" : "NOT COLLECTED");
        this.els.sceneCooling.textContent = s.coolingOn ? "ON" : "OFF";
        this.els.sceneBeam.textContent = s.beamOn ? "ACTIVE" : "OFF";
    },

    syncHUD() {
        this.els.levelLabel.textContent = `${this.level.id}`;
        this.els.currentStep.textContent = `${Math.min(this.state.currentStep, this.level.slots)} / ${this.level.slots}`;
        this.els.accuracy.textContent = `${this.state.accuracy}%`;
        this.els.stabilityFill.style.width = `${this.state.stability}%`;
        this.els.stabilityText.textContent = `${this.state.stability}%`;
        this.els.totalXP.textContent = `${this.state.totalXP}`;
        this.els.objective.textContent = this.level.objective;
        if (this.state.stability <= 35) {
            this.els.stabilityFill.style.background = "linear-gradient(90deg, #f97316, #ef4444)";
        } else {
            this.els.stabilityFill.style.background = "linear-gradient(90deg, #22c55e, #10b981)";
        }
    },

    setFeedback(msg, type) {
        this.els.feedback.className = `feedback ${type}`;
        this.els.feedback.textContent = msg;
    },

    markCurrentRow(statusClass = "") {
        const rows = [...this.els.stack.querySelectorAll(".stack-row")];
        rows.forEach((r) => r.classList.remove("current", "failed", "success"));
        if (this.state.currentStep < rows.length) {
            rows[this.state.currentStep].classList.add("current");
        }
        if (statusClass && this.state.currentStep < rows.length) {
            rows[this.state.currentStep].classList.add(statusClass);
        }
    },

    hasEmptySlot() {
        return this.state.stack.some((s) => !s);
    },

    stepOnce() {
        if (this.state.levelPassed) return;
        if (this.hasEmptySlot()) {
            this.setFeedback("Fill all steps first.", "error");
            return;
        }
        if (this.state.currentStep >= this.level.slots) {
            this.evaluateCompletion();
            return;
        }

        this.markCurrentRow();
        const idx = this.state.currentStep;
        const cmd = this.state.stack[idx];
        const result = this.level.apply(this.state.scene, cmd);

        if (!result.ok) {
            this.markCurrentRow("failed");
            this.state.accuracy = Math.max(0, this.state.accuracy - 10);
            this.state.stability = Math.max(0, this.state.stability - 20);
            this.syncHUD();
            this.renderScene();
            this.setFeedback(
                `Step ${idx + 1} failed. ${result.why}`,
                "error"
            );
            this.showBubble(`<strong>Crash Alert!</strong> ${result.why} Check your dependencies!`, 4000);
            return;
        }

        this.markCurrentRow("success");
        this.setFeedback(`Step ${idx + 1} done. ${result.text}`, "info");
        this.state.currentStep += 1;
        this.renderScene();
        this.syncHUD();

        if (this.state.currentStep >= this.level.slots) {
            this.evaluateCompletion();
        }
    },

    async runAll() {
        if (this.state.running || this.state.levelPassed) return;
        if (this.hasEmptySlot()) {
            this.setFeedback("Fill all steps first.", "error");
            return;
        }
        this.state.running = true;
        while (this.state.running && this.state.currentStep < this.level.slots && !this.state.levelPassed) {
            const before = this.state.currentStep;
            this.stepOnce();
            if (this.state.currentStep === before) break;
            await new Promise((r) => setTimeout(r, 750));
        }
        this.state.running = false;
    },

    restartRun() {
        this.state.scene = this.level.initialState();
        this.state.currentStep = 0;
        this.state.running = false;
        this.renderScene();
        this.syncHUD();
        [...this.els.stack.querySelectorAll(".stack-row")].forEach((r) => r.classList.remove("current", "failed", "success"));
        this.setFeedback("Reset done. Start again from Step 1.", "info");
    },

    clearStack() {
        this.state.stack = Array(this.level.slots).fill(null);
        this.restartRun();
        this.renderStack();
    },

    evaluateCompletion() {
        if (!this.level.completed(this.state.scene)) {
            this.state.accuracy = Math.max(0, this.state.accuracy - 10);
            this.state.stability = Math.max(0, this.state.stability - 15);
            this.syncHUD();
            this.setFeedback(
                "Flow ended, but mission is incomplete. Reorder and run again.",
                "error"
            );
            return;
        }

        this.state.levelPassed = true;
        const bonus = this.state.accuracy >= 80 ? 20 : 0;
        const gainedXP = this.level.baseXP + bonus;
        this.state.totalXP += gainedXP;
        this.syncHUD();
        this.els.nextLevelBtn.disabled = false;
        this.setFeedback(
            `Level clear. +${gainedXP} XP${bonus ? " (clean bonus)" : ""}.`,
            "success"
        );
        this.showBubble(`<strong>Level Optimized!</strong> Perfect execution flow. You're thinking like a systems architect now!`, 5000);
        this.saveProgress();
    },

    nextLevel() {
        if (this.state.levelIndex < this.levels.length - 1) {
            this.loadLevel(this.state.levelIndex + 1);
        } else {
            this.state.totalXP += 50;
            this.syncHUD();
            localStorage.setItem("flow_controller_title", "Flow Controller");
            this.saveProgress();
            this.setFeedback("All levels done. Title unlocked: Flow Controller. +50 XP.", "success");
        }
    },

    prevLevel() {
        if (this.state.levelIndex > 0) {
            this.loadLevel(this.state.levelIndex - 1);
        }
    },

    saveProgress() {
        localStorage.setItem("flow_controller_progress", JSON.stringify({
            totalXP: this.state.totalXP
        }));
    },

    restoreProgress() {
        try {
            const raw = localStorage.getItem("flow_controller_progress");
            if (!raw) return;
            const data = JSON.parse(raw);
            if (typeof data.totalXP === "number") this.state.totalXP = data.totalXP;
        } catch (e) {
            // Ignore bad saved state
        }
    }
};

document.addEventListener("DOMContentLoaded", () => {
    FlowController.init();
});
