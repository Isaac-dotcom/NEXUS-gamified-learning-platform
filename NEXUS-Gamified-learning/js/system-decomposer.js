const SystemDecomposer = {
    state: {
        mission: 1,
        xp: 0,
        complexity: 0,
        focus: 100,
        completed: {},
        attemptByMission: {},
        hintIndexByMission: {},
        missionStartByMission: {},
        revealUsedByMission: {}
    },
    stuckMs: 90000,
    helperTickMs: 4000,
    depOrder: ["Boil water", "Add coffee powder", "Pour water", "Drink coffee"],
    m1Required: ["Design structure", "Gather materials", "Build body", "Install engine", "Test systems"],
    m2Good: [
        "Take two slices of bread",
        "Place pan on stove",
        "Turn stove on",
        "Crack egg into pan",
        "Toast bread",
        "Place egg on plate",
        "Place toast on plate",
        "Serve breakfast plate"
    ],
    m4Groups: {
        login: ["Open app", "Type email", "Type password", "Press login"],
        payment: ["Choose movie", "Pick seats", "Confirm amount", "Pay now"],
        delivery: ["Enter address", "Choose delivery slot", "Track status", "Receive confirmation"]
    },
    m5Required: {
        input: ["Select movie", "Choose seats", "Enter payment details"],
        process: ["Check seat availability", "Calculate total price", "Create booking record"],
        decision: ["Approve or reject payment", "Check if seats already sold", "Decide success or failure"],
        output: ["Show booking confirmation", "Send ticket", "Show error message if failed"]
    },
    missionHints: {
        1: [
            "Pick real build steps, not celebration/social steps.",
            "Your plan should include design, material prep, assembly, and testing.",
            "Aim for at least 5 items and cover most core build phases."
        ],
        2: [
            "Every line should be one tiny physical action.",
            "Avoid vague phrases like 'cook food' or 'make breakfast'.",
            "Use concrete sequence steps such as turning on stove, cracking egg, and serving."
        ],
        3: [
            "Think strict order: no action can happen before its dependency.",
            "Start with water prep before coffee actions.",
            "Final order should end with drinking only after preparation is complete."
        ],
        4: [
            "Group by process domain: login, payment, and delivery.",
            "If a step mentions credentials, it belongs to login.",
            "If a step mentions money/amount, it belongs to payment; address/slot/tracking is delivery."
        ],
        5: [
            "Use all four system stages: input, process, decision, output.",
            "Do not keep any 'automatic' or 'skip check' assumptions.",
            "Each stage should contain explicit logic cards that match booking flow."
        ]
    },

    init() {
        this.cacheEls();
        this.bindEvents();
        this.renderMission();
        this.updateHUD();
        this.initHelper();
    },

    cacheEls() {
        this.elMission = document.getElementById("mission-content");
        this.elFeedback = document.getElementById("feedback");
        this.elCheck = document.getElementById("check-btn");
        this.elNext = document.getElementById("next-btn");
        this.elXP = document.getElementById("xp-val");
        this.elComplexity = document.getElementById("complexity-val");
        this.elComplexityFill = document.getElementById("complexity-fill");
        this.elFocus = document.getElementById("focus-val");
        this.elFocusFill = document.getElementById("focus-fill");
        this.elBadge = document.getElementById("badge-pill");
        this.tabs = [...document.querySelectorAll(".mission-tab")];
        this.helperToggle = document.getElementById("helper-toggle");
        this.helperPanel = document.getElementById("helper-panel");
        this.helperClose = document.getElementById("helper-close");
        this.helperStatus = document.getElementById("helper-status");
        this.helperHint = document.getElementById("helper-hint");
        this.helperHintBtn = document.getElementById("helper-hint-btn");
        this.helperRevealBtn = document.getElementById("helper-reveal-btn");
        this.chatBubble = document.getElementById("sd-chat-bubble");
        this.bubbleText = document.getElementById("bubble-text");
        this.bubbleActions = document.getElementById("bubble-actions");
        this.mascotImg = document.getElementById("mascot-img");
    },

    bindEvents() {
        this.elCheck.addEventListener("click", () => this.checkCurrentMission());
        this.elNext.addEventListener("click", () => this.nextMission());
        this.tabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                if (!tab.disabled) {
                    this.state.mission = Number(tab.dataset.mission);
                    this.renderMission();
                    this.trackInteraction();
                }
            });
        });

        this.helperToggle.addEventListener("click", () => {
            this.toggleHelper(true);
            this.hideBubble();
        });
        this.helperClose.addEventListener("click", () => this.toggleHelper(false));
        this.helperHintBtn.addEventListener("click", () => this.giveHint());
        this.helperRevealBtn.addEventListener("click", () => this.revealAnswer());

        this.chatBubble.addEventListener("click", (e) => {
            if (e.target.closest(".bubble-close")) {
                this.hideBubble();
            }
        });

        document.addEventListener("dragstart", () => this.trackInteraction());
        document.addEventListener("drop", () => this.trackInteraction());
        document.addEventListener("keydown", () => this.trackInteraction());
        document.addEventListener("pointerdown", () => this.trackInteraction());
    },

    initHelper() {
        this.enterMission(this.state.mission);
        this.toggleHelper(false);
        this.helperHint.textContent = "Hint 1 is ready when you need it.";
        this.helperInterval = setInterval(() => this.updateHelperStatus(), this.helperTickMs);
        this.showBubble("Hey! I'm your decomposition guide. Stuck? Just click me!", 5000);
        this.updateHelperStatus();
    },

    showBubble(text, duration = null) {
        this.bubbleText.innerHTML = text;
        this.chatBubble.classList.add("visible");
        this.helperToggle.classList.add("talking");

        // Add close button if not present
        if (!this.chatBubble.querySelector(".bubble-close")) {
            const close = document.createElement("button");
            close.className = "bubble-close";
            close.innerHTML = "×";
            close.onclick = (e) => {
                e.stopPropagation();
                this.hideBubble();
            };
            this.chatBubble.appendChild(close);
        }

        if (duration) {
            if (this.bubbleTimeout) clearTimeout(this.bubbleTimeout);
            this.bubbleTimeout = setTimeout(() => {
                this.chatBubble.classList.remove("visible");
                this.helperToggle.classList.remove("talking");
            }, duration);
        } else {
            setTimeout(() => this.helperToggle.classList.remove("talking"), 2000);
        }
    },

    hideBubble() {
        this.chatBubble.classList.remove("visible");
    },

    toggleHelper(open) {
        this.helperPanel.classList.toggle("open", open);
    },

    enterMission(mission) {
        if (!this.state.missionStartByMission[mission]) {
            this.state.missionStartByMission[mission] = Date.now();
        }
        if (typeof this.state.attemptByMission[mission] !== "number") {
            this.state.attemptByMission[mission] = 0;
        }
        if (typeof this.state.hintIndexByMission[mission] !== "number") {
            this.state.hintIndexByMission[mission] = 0;
        }
        this.updateHelperStatus();
    },

    trackInteraction() {
        this.lastInteractionAt = Date.now();
    },

    getMissionElapsed(mission) {
        const start = this.state.missionStartByMission[mission] || Date.now();
        return Date.now() - start;
    },

    isMissionStuck(mission) {
        const attempts = this.state.attemptByMission[mission] || 0;
        const elapsed = this.getMissionElapsed(mission);
        return attempts >= 3 || elapsed >= this.stuckMs;
    },

    updateHelperStatus() {
        const mission = this.state.mission;
        const attempts = this.state.attemptByMission[mission] || 0;
        const elapsedSec = Math.floor(this.getMissionElapsed(mission) / 1000);
        const stuck = this.isMissionStuck(mission);
        this.helperRevealBtn.disabled = !stuck || !!this.state.completed[mission];

        if (this.state.completed[mission]) {
            this.helperStatus.textContent = `Mission ${mission} complete. Move to next mission.`;
            return;
        }

        if (stuck && !this.state.revealUsedByMission[mission]) {
            this.helperStatus.textContent = `You seem stuck on Mission ${mission} (${attempts} failed checks, ${elapsedSec}s). Reveal is unlocked.`;
            this.showBubble(`You've been at it for ${elapsedSec}s! Need me to <strong>Reveal the Answer</strong>?`, null);
            this.renderBubbleActions(true);
            this.helperToggle.classList.add("stuck-pulse");
            return;
        }

        this.helperToggle.classList.remove("stuck-pulse");

        if (attempts > 1 && !stuck) {
            this.showBubble(`That's ${attempts} tries. Maybe a hint would help?`);
            this.renderBubbleActions(false);
        }

        this.helperStatus.textContent = `Mission ${mission}: ${attempts} failed checks, ${elapsedSec}s elapsed.`;
    },

    renderBubbleActions(showReveal) {
        this.bubbleActions.innerHTML = "";
        const hintBtn = document.createElement("button");
        hintBtn.className = "bubble-btn";
        hintBtn.textContent = "Give Hint";
        hintBtn.onclick = (e) => {
            e.stopPropagation();
            this.giveHint();
            this.toggleHelper(true);
        };
        this.bubbleActions.appendChild(hintBtn);

        if (showReveal) {
            const revealBtn = document.createElement("button");
            revealBtn.className = "bubble-btn primary";
            revealBtn.textContent = "Reveal Answer";
            revealBtn.onclick = (e) => {
                e.stopPropagation();
                this.revealAnswer();
                this.toggleHelper(true);
            };
            this.bubbleActions.appendChild(revealBtn);
        }
    },

    giveHint() {
        const mission = this.state.mission;
        const hints = this.missionHints[mission] || ["Break the mission into explicit, testable steps."];
        const idx = this.state.hintIndexByMission[mission] || 0;
        const clamped = Math.min(idx, hints.length - 1);
        this.helperHint.innerHTML = `<strong>Hint ${clamped + 1}:</strong> ${hints[clamped]}`;
        this.state.hintIndexByMission[mission] = Math.min(clamped + 1, hints.length - 1);
        this.updateHelperStatus();
    },

    getRevealHtml(mission) {
        if (mission === 1) {
            return `
                <strong>Mission 1 Answer:</strong>
                <ol>
                    <li>Design structure</li>
                    <li>Gather materials</li>
                    <li>Build body</li>
                    <li>Install engine</li>
                    <li>Test systems</li>
                </ol>
            `;
        }
        if (mission === 2) {
            return `
                <strong>Mission 2 Answer (example):</strong>
                <ol>
                    <li>Take two slices of bread</li>
                    <li>Place pan on stove</li>
                    <li>Turn stove on</li>
                    <li>Crack egg into pan</li>
                    <li>Toast bread</li>
                    <li>Place egg on plate</li>
                    <li>Place toast on plate</li>
                    <li>Serve breakfast plate</li>
                </ol>
            `;
        }
        if (mission === 3) {
            return `
                <strong>Mission 3 Correct Order:</strong>
                <ol>
                    <li>Boil water</li>
                    <li>Add coffee powder</li>
                    <li>Pour water</li>
                    <li>Drink coffee</li>
                </ol>
            `;
        }
        if (mission === 4) {
            return `
                <strong>Mission 4 Grouping:</strong>
                <p><strong>Login:</strong> Open app, Type email, Type password, Press login</p>
                <p><strong>Payment:</strong> Choose movie, Pick seats, Confirm amount, Pay now</p>
                <p><strong>Delivery:</strong> Enter address, Choose delivery slot, Track status, Receive confirmation</p>
            `;
        }
        if (mission === 5) {
            return `
                <strong>Mission 5 Stages:</strong>
                <p><strong>Input:</strong> Select movie, Choose seats, Enter payment details</p>
                <p><strong>Process:</strong> Check seat availability, Calculate total price, Create booking record</p>
                <p><strong>Decision:</strong> Approve or reject payment, Check if seats already sold, Decide success or failure</p>
                <p><strong>Output:</strong> Show booking confirmation, Send ticket, Show error message if failed</p>
            `;
        }
        return "<strong>No reveal available for this mission.</strong>";
    },

    revealAnswer() {
        const mission = this.state.mission;
        if (!this.isMissionStuck(mission) || this.state.completed[mission]) return;
        this.state.revealUsedByMission[mission] = true;
        this.helperHint.innerHTML = this.getRevealHtml(mission);
        this.setFeedback(`Reveal used for Mission ${mission}. Study the structure, then try it yourself.`, "info");
        this.updateHelperStatus();
    },

    updateHUD() {
        this.elXP.textContent = this.state.xp;
        this.elComplexity.textContent = `${this.state.complexity}%`;
        this.elComplexityFill.style.width = `${this.state.complexity}%`;
        this.elFocus.textContent = `${this.state.focus}%`;
        this.elFocusFill.style.width = `${this.state.focus}%`;
        if (this.state.focus < 35) {
            this.elFocusFill.style.filter = "saturate(1.4)";
        } else {
            this.elFocusFill.style.filter = "none";
        }
        if (Object.keys(this.state.completed).length === 5) {
            this.elBadge.textContent = "Badge: System Decomposer";
            this.elBadge.classList.add("unlocked");
        }
    },

    setFeedback(text, type = "info") {
        this.elFeedback.className = `feedback ${type}`;
        this.elFeedback.textContent = text;
    },

    onWrong(message) {
        const mission = this.state.mission;
        this.state.attemptByMission[mission] = (this.state.attemptByMission[mission] || 0) + 1;
        this.state.focus = Math.max(0, this.state.focus - 12);
        if (this.state.focus === 0) {
            this.state.focus = 60;
            this.setFeedback(`${message} Focus reset to 60%. Try again with smaller steps.`, "error");
        } else {
            this.setFeedback(message, "error");
        }
        this.trackInteraction();
        this.updateHUD();
        this.updateHelperStatus();
    },

    markCompleted(mission, xpGain, complexityGain) {
        if (!this.state.completed[mission]) {
            this.state.completed[mission] = true;
            this.state.xp += xpGain;
            this.state.complexity = Math.min(100, this.state.complexity + complexityGain);
            this.state.focus = Math.min(100, this.state.focus + 8);
            this.unlockNext(mission + 1);
            this.showBubble(`<strong>Mission ${mission} Purged!</strong> Fantastic work, Architect. +${xpGain} XP secured.`, 4000);
        }
        this.elNext.disabled = false;
        this.trackInteraction();
        this.updateHUD();
        this.updateHelperStatus();
    },

    unlockNext(m) {
        const t = this.tabs.find((x) => Number(x.dataset.mission) === m);
        if (t) t.disabled = false;
    },

    setActiveTab() {
        this.tabs.forEach((t) => t.classList.toggle("active", Number(t.dataset.mission) === this.state.mission));
    },

    renderMission() {
        this.setActiveTab();
        this.enterMission(this.state.mission);
        this.elNext.disabled = !this.state.completed[this.state.mission];
        if (this.state.mission === 1) this.renderMission1();
        if (this.state.mission === 2) this.renderMission2();
        if (this.state.mission === 3) this.renderMission3();
        if (this.state.mission === 4) this.renderMission4();
        if (this.state.mission === 5) this.renderMission5();
        this.trackInteraction();
        this.updateHelperStatus();
    },

    renderMission1() {
        this.elMission.innerHTML = `
            <span class="mission-chip">Mission 1</span>
            <h2 class="mission-title">The Giant Task Illusion</h2>
            <p class="mission-sub">Big task: <strong>Build a spaceship</strong>. Drag 5+ sub-tasks into Build Plan.</p>
            <div class="grid-2">
                <div>
                    <h4 class="bucket-title">Task Pool</h4>
                    <div id="m1-pool" class="drag-list"></div>
                </div>
                <div>
                    <h4 class="bucket-title">Build Plan</h4>
                    <div id="m1-plan" class="drag-list"></div>
                </div>
            </div>
        `;
        const pool = [
            "Design structure", "Gather materials", "Build body", "Install engine", "Add control panel",
            "Test systems", "Buy snacks", "Take selfie", "Celebrate launch", "Paint logo"
        ];
        this.mountDragItems(document.getElementById("m1-pool"), this.shuffle(pool), "m1");
        this.enableDrop(document.getElementById("m1-pool"));
        this.enableDrop(document.getElementById("m1-plan"));
    },

    renderMission2() {
        this.elMission.innerHTML = `
            <span class="mission-chip">Mission 2</span>
            <h2 class="mission-title">Micro-Step Mode</h2>
            <p class="mission-sub">Task: <strong>Prepare breakfast</strong>. Drag only tiny executable steps into the flow.</p>
            <div class="grid-2">
                <div>
                    <h4 class="bucket-title">Mixed Step Pool</h4>
                    <div id="m2-pool" class="drag-list"></div>
                </div>
                <div>
                    <h4 class="bucket-title">Micro-Step Flow</h4>
                    <div id="m2-flow" class="drag-list"></div>
                </div>
            </div>
        `;
        const pool = [
            ...this.m2Good,
            "Make breakfast",
            "Do everything fast",
            "Cook food",
            "Finish cooking"
        ];
        this.mountDragItems(document.getElementById("m2-pool"), this.shuffle(pool), "m2");
        this.enableDrop(document.getElementById("m2-pool"));
        this.enableDrop(document.getElementById("m2-flow"));
    },

    renderMission3() {
        this.elMission.innerHTML = `
            <span class="mission-chip">Mission 3</span>
            <h2 class="mission-title">Dependency Puzzle</h2>
            <p class="mission-sub">Build the correct sequence. Wrong order triggers dependency warning.</p>
            <div class="grid-2">
                <div>
                    <h4 class="bucket-title">Step Pool</h4>
                    <div id="m3-pool" class="drag-list"></div>
                </div>
                <div>
                    <h4 class="bucket-title">Ordered Flow</h4>
                    <div id="m3-flow" class="drag-list"></div>
                </div>
            </div>
        `;
        this.mountDragItems(document.getElementById("m3-pool"), this.shuffle([...this.depOrder]), "m3");
        this.enableDrop(document.getElementById("m3-pool"));
        this.enableDrop(document.getElementById("m3-flow"));
    },

    renderMission4() {
        this.elMission.innerHTML = `
            <span class="mission-chip">Mission 4</span>
            <h2 class="mission-title">Chunk the Chaos</h2>
            <p class="mission-sub">Group each step into the correct process bucket.</p>
            <div class="grid-2">
                <div>
                    <h4 class="bucket-title">Unsorted Steps</h4>
                    <div id="m4-pool" class="drag-list"></div>
                </div>
                <div>
                    <div class="drop-col" id="bucket-login"><h4 class="bucket-title">Login Process</h4></div>
                    <div class="drop-col" id="bucket-payment"><h4 class="bucket-title">Payment Process</h4></div>
                    <div class="drop-col" id="bucket-delivery"><h4 class="bucket-title">Delivery Process</h4></div>
                </div>
            </div>
        `;
        const all = [...this.m4Groups.login, ...this.m4Groups.payment, ...this.m4Groups.delivery];
        this.mountDragItems(document.getElementById("m4-pool"), this.shuffle(all), "m4");
        ["m4-pool", "bucket-login", "bucket-payment", "bucket-delivery"].forEach((id) => this.enableDrop(document.getElementById(id)));
    },

    renderMission5() {
        this.elMission.innerHTML = `
            <span class="mission-chip">Mission 5</span>
            <h2 class="mission-title">The Headache Challenge</h2>
            <p class="mission-sub">Build movie booking logic by placing cards into stages.</p>
            <div class="grid-2">
                <div>
                    <h4 class="bucket-title">Logic Card Pool</h4>
                    <div id="m5-pool" class="drag-list"></div>
                </div>
                <div>
                    <div class="drop-col" id="m5-input"><h4 class="bucket-title">Input Stage</h4></div>
                    <div class="drop-col" id="m5-process"><h4 class="bucket-title">Processing Stage</h4></div>
                    <div class="drop-col" id="m5-decision"><h4 class="bucket-title">Decision Stage</h4></div>
                    <div class="drop-col" id="m5-output"><h4 class="bucket-title">Output Stage</h4></div>
                </div>
            </div>
        `;
        const all = [
            ...this.m5Required.input,
            ...this.m5Required.process,
            ...this.m5Required.decision,
            ...this.m5Required.output,
            "System handles everything automatically",
            "Skip payment check"
        ];
        this.mountDragItems(document.getElementById("m5-pool"), this.shuffle(all), "m5");
        ["m5-pool", "m5-input", "m5-process", "m5-decision", "m5-output"].forEach((id) => this.enableDrop(document.getElementById(id)));
    },

    mountDragItems(container, items, group) {
        container.innerHTML = "";
        items.forEach((txt) => {
            const chip = document.createElement("div");
            chip.className = "step-chip";
            chip.draggable = true;
            chip.textContent = txt;
            chip.dataset.group = group;
            chip.addEventListener("dragstart", (e) => {
                e.dataTransfer.setData("text/plain", txt);
                e.dataTransfer.setData("group", group);
            });
            container.appendChild(chip);
        });
    },

    enableDrop(el) {
        el.addEventListener("dragover", (e) => e.preventDefault());
        el.addEventListener("drop", (e) => {
            e.preventDefault();
            const txt = e.dataTransfer.getData("text/plain");
            const group = e.dataTransfer.getData("group");
            if (!txt) return;
            const all = [...document.querySelectorAll(`.step-chip[data-group="${group}"]`)];
            const found = all.find((x) => x.textContent === txt);
            if (found) el.appendChild(found);
        });
    },

    checkCurrentMission() {
        this.trackInteraction();
        if (this.state.mission === 1) return this.checkMission1();
        if (this.state.mission === 2) return this.checkMission2();
        if (this.state.mission === 3) return this.checkMission3();
        if (this.state.mission === 4) return this.checkMission4();
        if (this.state.mission === 5) return this.checkMission5();
    },

    checkMission1() {
        const plan = [...document.querySelectorAll("#m1-plan .step-chip")].map((x) => x.textContent);
        if (plan.length < 5) return this.onWrong("Add at least 5 sub-tasks to Build Plan.");
        const covered = this.m1Required.filter((x) => plan.includes(x)).length;
        if (covered < 4) return this.onWrong("Your plan misses core build stages. Add design, build, install, and test style steps.");
        this.markCompleted(1, 40, 18);
        this.setFeedback("Great start. Big task became smaller solvable tasks.", "success");
    },

    checkMission2() {
        const flow = [...document.querySelectorAll("#m2-flow .step-chip")].map((x) => x.textContent);
        if (flow.length < 8) return this.onWrong("Need at least 8 micro-steps.");
        const vague = flow.find((x) => /make breakfast|do everything|cook food|finish cooking/i.test(x));
        if (vague) return this.onWrong(`Too abstract. Break it down further. Problem step: "${vague}"`);
        const hits = this.m2Good.filter((x) => flow.includes(x)).length;
        if (hits < 6) return this.onWrong("You need more concrete executable steps.");
        this.markCompleted(2, 45, 16);
        this.setFeedback("Precision improved. You wrote actions a machine could follow.", "success");
    },

    checkMission3() {
        const flow = [...document.querySelectorAll("#m3-flow .step-chip")].map((x) => x.textContent.trim());
        if (flow.length !== this.depOrder.length) return this.onWrong("Move all steps into Ordered Flow first.");
        for (let i = 0; i < this.depOrder.length; i++) {
            if (flow[i] !== this.depOrder[i]) {
                return this.onWrong(`Dependency Warning: "${flow[i]}" cannot run at step ${i + 1}.`);
            }
        }
        this.markCompleted(3, 55, 20);
        this.setFeedback("Correct flow. You respected dependency chains.", "success");
    },

    checkMission4() {
        const login = [...document.querySelectorAll("#bucket-login .step-chip")].map((x) => x.textContent);
        const payment = [...document.querySelectorAll("#bucket-payment .step-chip")].map((x) => x.textContent);
        const delivery = [...document.querySelectorAll("#bucket-delivery .step-chip")].map((x) => x.textContent);
        if (login.length + payment.length + delivery.length !== 12) {
            return this.onWrong("Group all 12 steps into the three process buckets.");
        }
        const miss = (arr, exp) => exp.find((x) => !arr.includes(x));
        const bad =
            miss(login, this.m4Groups.login) ||
            miss(payment, this.m4Groups.payment) ||
            miss(delivery, this.m4Groups.delivery);
        if (bad) return this.onWrong(`Chunk error: "${bad}" is in the wrong group.`);
        this.markCompleted(4, 60, 20);
        this.setFeedback("Clean chunking. You organized chaos into modules.", "success");
    },

    checkMission5() {
        const input = [...document.querySelectorAll("#m5-input .step-chip")].map((x) => x.textContent);
        const process = [...document.querySelectorAll("#m5-process .step-chip")].map((x) => x.textContent);
        const decision = [...document.querySelectorAll("#m5-decision .step-chip")].map((x) => x.textContent);
        const output = [...document.querySelectorAll("#m5-output .step-chip")].map((x) => x.textContent);
        const total = input.length + process.length + decision.length + output.length;
        if (total < 12) return this.onWrong("Use more logic cards. Your system is incomplete.");

        const assumption = [input, process, decision, output].flat().find((x) => /automatically|skip payment/i.test(x));
        if (assumption) return this.onWrong(`Assumption detected: "${assumption}". Replace with explicit logic.`);

        const miss = (arr, exp) => exp.find((x) => !arr.includes(x));
        const missing =
            miss(input, this.m5Required.input) ||
            miss(process, this.m5Required.process) ||
            miss(decision, this.m5Required.decision) ||
            miss(output, this.m5Required.output);
        if (missing) return this.onWrong(`Missing or misplaced logic: "${missing}".`);

        this.markCompleted(5, 100, 26);
        this.setFeedback("System complete. You decomposed a complex problem into clear staged logic.", "success");
    },

    nextMission() {
        this.trackInteraction();
        if (this.state.mission < 5) {
            this.state.mission += 1;
            this.renderMission();
            this.setFeedback(`Mission ${this.state.mission} ready.`, "info");
        }
    },

    shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
};

document.addEventListener("DOMContentLoaded", () => SystemDecomposer.init());

