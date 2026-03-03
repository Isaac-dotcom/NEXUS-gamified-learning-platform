/**
 * NEXUS - Gamified Learning Platform
 * Firebase-Powered Full Stack SPA
 */



// â”€â”€ BADGE RARITY COLOURS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const RARITY = {
    common: { label: 'Common', color: '#94a3b8', glow: '0 0 12px rgba(148,163,184,0.4)', bg: 'rgba(148,163,184,0.08)' },
    rare: { label: 'Rare', color: '#60a5fa', glow: '0 0 16px rgba(96,165,250,0.5)', bg: 'rgba(96,165,250,0.1)' },
    epic: { label: 'Epic', color: '#a855f7', glow: '0 0 20px rgba(168,85,247,0.55)', bg: 'rgba(168,85,247,0.1)' },
    legendary: { label: 'Legendary', color: '#f59e0b', glow: '0 0 24px rgba(245,158,11,0.7)', bg: 'rgba(245,158,11,0.1)' },
};

const ACHIEVEMENTS = [
    // â”€â”€ COMMON â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    { id: 'first_login', name: 'Pioneer', icon: '👑', rarity: 'legendary', desc: 'The very first seeker of Nexus' },
    { id: 'first_lesson', name: 'First Spark', icon: '✨', rarity: 'common', desc: 'Completed your first lesson' },
    { id: 'profile_set', name: 'Identity', icon: '🪪', rarity: 'common', desc: 'Set up your profile' },
    { id: 'xp_100', name: 'XP Rookie', icon: '🟢', rarity: 'common', desc: 'Earned 100 XP' },
    // â”€â”€ RARE â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    { id: 'xp_500', name: 'XP Seeker', icon: '💠', rarity: 'rare', desc: 'Earned 500 XP' },
    { id: 'streak_3', name: 'On a Roll', icon: '🔥', rarity: 'rare', desc: 'Maintained a 3-day streak' },
    { id: 'lessons_5', name: 'Momentum', icon: '⚡', rarity: 'rare', desc: 'Completed 5 lessons' },
    { id: 'quiz_master', name: 'Brainiac', icon: '🧠', rarity: 'rare', desc: 'Scored 100% on any quiz' },
    { id: 'night_owl', name: 'Night Owl', icon: '🦉', rarity: 'rare', desc: 'Studied after midnight' },
    // â”€â”€ EPIC â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    { id: 'xp_1000', name: 'XP Veteran', icon: '💎', rarity: 'epic', desc: 'Earned 1000 XP' },
    { id: 'streak_7', name: 'Relentless', icon: '🌊', rarity: 'epic', desc: 'Maintained a 7-day streak' },
    { id: 'level_5', name: 'Rising Star', icon: '🌟', rarity: 'epic', desc: 'Reached Level 5' },
    { id: 'lessons_10', name: 'Dedicated', icon: '📚', rarity: 'epic', desc: 'Completed 10 lessons' },
    { id: 'speed_demon', name: 'Speed Demon', icon: '🏎️', rarity: 'epic', desc: 'Completed a lesson in under 3 min' },
    // â”€â”€ LEGENDARY â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    { id: 'xp_5000', name: 'XP Overlord', icon: '👑', rarity: 'legendary', desc: 'Earned 5000 XP' },
    { id: 'streak_30', name: 'Unstoppable', icon: '🔱', rarity: 'legendary', desc: 'Maintained a 30-day streak' },
    { id: 'level_10', name: 'Grand Scholar', icon: '🏛️', rarity: 'legendary', desc: 'Reached Level 10' },
    { id: 'completionist', name: 'Completionist', icon: '🎯', rarity: 'legendary', desc: 'Completed every lesson' },
];

const AV_BASE = 'https://api.dicebear.com/9.x';
const AVATARS = [
    { id: 'av1', label: 'Blaze', img: `${AV_BASE}/adventurer/svg?seed=Blaze&backgroundColor=1a1a2e,16213e&backgroundType=gradientLinear` },
    { id: 'av2', label: 'Nova', img: `${AV_BASE}/adventurer/svg?seed=Nova&backgroundColor=7f0000,c62828&backgroundType=gradientLinear` },
    { id: 'av3', label: 'Sage', img: `${AV_BASE}/adventurer/svg?seed=Sage&backgroundColor=4a148c,7b1fa2&backgroundType=gradientLinear` },
    { id: 'av4', label: 'Cypher', img: `${AV_BASE}/adventurer/svg?seed=Cypher&backgroundColor=006064,00acc1&backgroundType=gradientLinear` },
    { id: 'av5', label: 'Shadow', img: `${AV_BASE}/adventurer/svg?seed=Shadow&backgroundColor=212121,424242&backgroundType=gradientLinear` },
    { id: 'av6', label: 'Atlas', img: `${AV_BASE}/adventurer/svg?seed=Atlas&backgroundColor=1b5e20,2e7d32&backgroundType=gradientLinear` },
    { id: 'av7', label: 'Raven', img: `${AV_BASE}/adventurer/svg?seed=Raven&backgroundColor=bf360c,e64a19&backgroundType=gradientLinear` },
    { id: 'av8', label: 'Orion', img: `${AV_BASE}/adventurer/svg?seed=Orion&backgroundColor=880e4f,c2185b&backgroundType=gradientLinear` },
    { id: 'av9', label: 'Ember', img: `${AV_BASE}/adventurer/svg?seed=Ember&backgroundColor=e65100,f57c00&backgroundType=gradientLinear` },
    { id: 'av10', label: 'Storm', img: `${AV_BASE}/adventurer/svg?seed=Storm&backgroundColor=f57f17,fbc02d&backgroundType=gradientLinear` },
    { id: 'av11', label: 'Vex', img: `${AV_BASE}/adventurer/svg?seed=Vex&backgroundColor=37474f,546e7a&backgroundType=gradientLinear` },
    { id: 'av12', label: 'Luna', img: `${AV_BASE}/adventurer/svg?seed=Luna&backgroundColor=880e4f,e91e63&backgroundType=gradientLinear` },
];

function getAvatar(id) {
    return AVATARS.find(a => a.id === id) || AVATARS[0];
}

function renderAvatarCircle(avId, size = '3rem') {
    const av = getAvatar(avId);
    return `<img src="${av.img}" alt="${av.label}" title="${av.label}" style="width:${size};height:${size};border-radius:50%;object-fit:cover;flex-shrink:0;border:2px solid rgba(255,255,255,0.2);box-shadow:0 4px 12px rgba(0,0,0,0.4);"/>`;
}

// --- STATE ---
let state = {
    user: null,       // Firebase Auth user
    userData: null,    // Firestore user document
};

// --- APP ROOT ---
const appEl = document.getElementById('app');
const esc = (window.NEXUSCore && window.NEXUSCore.escapeHtml)
    ? window.NEXUSCore.escapeHtml
    : (v) => String(v ?? '');

// ========================================================
// EFFECTS ENGINE
// ========================================================

// â”€â”€ Sound FX (Web Audio API — no external files needed) â”€â”€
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
        xpGain() {
            // Bright upward click chime
            try {
                tone(880, 'sine', 0, 0.08, 0.18);
                tone(1320, 'sine', 0.06, 0.07, 0.12);
            } catch (e) { }
        },
        levelUp() {
            // Triumphant arpeggio
            try {
                [523, 659, 784, 1047].forEach((f, i) => tone(f, 'sine', i * 0.1, 0.25, 0.2));
                tone(1047, 'square', 0.42, 0.35, 0.08);
            } catch (e) { }
        },
        badgeUnlock() {
            // Warm chime sparkle
            try {
                tone(698, 'sine', 0, 0.15, 0.18);
                tone(880, 'sine', 0.1, 0.15, 0.15);
                tone(1175, 'sine', 0.2, 0.2, 0.12);
            } catch (e) { }
        },
        completion() {
            // Big fanfare
            try {
                [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 'sine', i * 0.08, 0.3, 0.22));
                [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 'square', i * 0.08 + 0.05, 0.2, 0.05));
            } catch (e) { }
        },
        click() {
            // Soft UI click
            try { tone(440, 'sine', 0, 0.05, 0.12); } catch (e) { }
        }
    };
})();

// â”€â”€ Level Up Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function showLevelUpModal(newLevel) {
    // Remove any existing modal
    document.getElementById('lvlup-modal')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'lvlup-modal';
    overlay.innerHTML = `
        <div class="lvlup-backdrop"></div>
        <div class="lvlup-box">
            <div class="lvlup-stars">
                ${Array.from({ length: 12 }).map(() => '<span class="lvlup-star">★</span>').join('')}
            </div>
            <div class="lvlup-badge-ring">
                <span class="lvlup-number">${newLevel}</span>
            </div>
            <h2 class="lvlup-title">Level Up!</h2>
            <p class="lvlup-sub">You are now <b>Level ${newLevel}</b> — keep it up!</p>
            <button class="lvlup-close" onclick="document.getElementById('lvlup-modal').remove()">Continue <i data-lucide="arrow-right" style="width:15px;height:15px;"></i></button>
        </div>
    `;
    document.body.appendChild(overlay);
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Auto-dismiss after 5s
    setTimeout(() => overlay.remove(), 5000);
}

// â”€â”€ Badge Toast (top-right) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function showBadgeToast(ach) {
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
    // Slide in
    requestAnimationFrame(() => el.classList.add('bti-visible'));
    // Auto-dismiss after 5s
    setTimeout(() => {
        el.classList.remove('bti-visible');
        setTimeout(() => el.remove(), 400);
    }, 5000);
}

// â”€â”€ Confetti burst â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function triggerConfetti() {
    if (typeof confetti === 'undefined') return;
    SoundFX.completion();
    const colors = ['#6366f1', '#a855f7', '#f59e0b', '#10b981', '#60a5fa', '#f472b6', '#ffffff'];
    // Left burst
    confetti({ particleCount: 120, spread: 80, origin: { x: 0.2, y: 0.5 }, colors });
    // Right burst
    setTimeout(() => confetti({ particleCount: 120, spread: 80, origin: { x: 0.8, y: 0.5 }, colors }), 200);
    // Centre shower
    setTimeout(() => confetti({ particleCount: 200, spread: 120, startVelocity: 35, origin: { x: 0.5, y: 0.1 }, colors, gravity: 0.9 }), 450);
    // Trailing trickle
    let t = 700;
    for (let i = 0; i < 3; i++) {
        setTimeout(() => confetti({ particleCount: 60, spread: 60, origin: { x: Math.random(), y: 0 }, colors, gravity: 1.1 }), t);
        t += 300;
    }
}

// ========== FIREBASE AUTH HELPERS ==========

const AUTH_NOTICE_KEY = 'nexusAuthNotice';
const PENDING_PROFILE_KEY = 'nexusPendingProfiles';

function setAuthNotice(message, type = 'info') {
    sessionStorage.setItem(AUTH_NOTICE_KEY, JSON.stringify({ message, type }));
}

function consumeAuthNotice() {
    try {
        const raw = sessionStorage.getItem(AUTH_NOTICE_KEY);
        if (!raw) return null;
        sessionStorage.removeItem(AUTH_NOTICE_KEY);
        return JSON.parse(raw);
    } catch (e) {
        sessionStorage.removeItem(AUTH_NOTICE_KEY);
        return null;
    }
}

function readPendingProfiles() {
    try {
        return JSON.parse(localStorage.getItem(PENDING_PROFILE_KEY) || '{}');
    } catch (e) {
        return {};
    }
}

function writePendingProfiles(data) {
    localStorage.setItem(PENDING_PROFILE_KEY, JSON.stringify(data));
}

function setPendingProfile(uid, profile) {
    const pending = readPendingProfiles();
    pending[uid] = profile;
    writePendingProfiles(pending);
}

function getPendingProfile(uid) {
    const pending = readPendingProfiles();
    return pending[uid] || null;
}

function clearPendingProfile(uid) {
    const pending = readPendingProfiles();
    if (!pending[uid]) return;
    delete pending[uid];
    writePendingProfiles(pending);
}

function mapAuthError(err) {
    switch (err?.code) {
        case 'auth/invalid-email':
            return 'Invalid email address. Please enter a valid email.';
        case 'auth/weak-password':
            return 'Weak password. Use at least 6 characters.';
        case 'auth/email-already-in-use':
            return 'This email is already in use. Please sign in instead.';
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
            return 'Invalid email or password.';
        case 'auth/too-many-requests':
            return 'Too many attempts. Please wait and try again.';
        default:
            return err?.message || 'Authentication failed. Please try again.';
    }
}

async function ensureUserProfileDoc(user, fallbackUsername = '') {
    if (!user || !user.emailVerified) return null;

    const ref = db.collection('users').doc(user.uid);
    const existing = await ref.get();
    if (existing.exists) return { id: existing.id, ...existing.data() };

    const pending = getPendingProfile(user.uid);
    const username =
        (pending && pending.username) ||
        fallbackUsername ||
        user.displayName ||
        (user.email ? user.email.split('@')[0] : 'Learner');

    const profile = {
        username,
        email: user.email || '',
        xp: 0,
        level: 1, // XP Level
        unlockedLevel: 1, // Curriculum Level
        streak: 1,
        lastLogin: firebase.firestore.FieldValue.serverTimestamp(),
        completedLevels: [],
        completedLessons: [],
        unlockedAchievements: ['first_login'],
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        emailVerifiedAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    await ref.set(profile);
    clearPendingProfile(user.uid);
    return { id: user.uid, ...profile };
}

let authFormState = {
    message: '',
    type: 'info',
    showResend: false
};

function setAuthFormState(message = '', type = 'info', showResend = false) {
    authFormState = { message, type, showResend };
}

function renderAuthFeedback() {
    const messageEl = document.getElementById('auth-inline-message');
    const resendBtn = document.getElementById('resend-verification-btn');
    const verifiedBtn = document.getElementById('verified-continue-btn');
    if (!messageEl) return;

    if (authFormState.message) {
        const isError = authFormState.type === 'error';
        messageEl.style.display = 'block';
        messageEl.style.padding = '0.75rem 0.9rem';
        messageEl.style.marginBottom = '1rem';
        messageEl.style.borderRadius = '12px';
        messageEl.style.border = `1px solid ${isError ? 'rgba(220,38,38,0.4)' : 'rgba(16,185,129,0.4)'}`;
        messageEl.style.background = isError ? 'rgba(220,38,38,0.12)' : 'rgba(16,185,129,0.12)';
        messageEl.style.color = isError ? '#fecaca' : '#bbf7d0';
        messageEl.textContent = authFormState.message;
    } else {
        messageEl.style.display = 'none';
        messageEl.textContent = '';
    }

    if (resendBtn) {
        resendBtn.style.display = authFormState.showResend ? 'block' : 'none';
    }
    if (verifiedBtn) {
        verifiedBtn.style.display = authFormState.showResend ? 'block' : 'none';
    }
}

async function signUp(username, email, password) {
    try {
        const cred = await auth.createUserWithEmailAndPassword(email, password);
        await cred.user.sendEmailVerification();
        setPendingProfile(cred.user.uid, {
            username,
            email,
            createdAt: Date.now()
        });
        await auth.signOut();

        setAuthNotice('Verification email sent. Please check your inbox.', 'success');
        setAuthFormState('Verification email sent. Please check your inbox.', 'success', false);
        navigate('login');
    } catch (err) {
        showToast(mapAuthError(err), 'error');
    }
}

async function logIn(email, password) {
    try {
        const cred = await auth.signInWithEmailAndPassword(email, password);
        await cred.user.reload();

        if (!cred.user.emailVerified) {
            setAuthFormState('Please verify your email before continuing.', 'error', true);
            navigate('login');
            return;
        }

        await ensureUserProfileDoc(cred.user);
        showToast('Welcome back!', 'success');
        await loadUserData(cred.user);
        navigate('dashboard');
    } catch (err) {
        const msg = mapAuthError(err);
        setAuthFormState(msg, 'error', false);
        showToast(msg, 'error');
        if (appEl.className === 'login') renderAuthFeedback();
    }
}

async function resendVerificationEmail() {
    try {
        const user = auth.currentUser;
        if (!user) {
            setAuthFormState('Sign in first to resend verification email.', 'error', false);
            renderAuthFeedback();
            return;
        }

        await user.reload();
        if (user.emailVerified) {
            setAuthFormState('Your email is already verified. You can continue.', 'success', false);
            renderAuthFeedback();
            return;
        }

        await user.sendEmailVerification();
        setAuthFormState('Verification email sent. Please check your inbox.', 'success', true);
        renderAuthFeedback();
    } catch (err) {
        setAuthFormState(mapAuthError(err), 'error', true);
        renderAuthFeedback();
    }
}

async function checkVerificationAndContinue(email = '', password = '') {
    try {
        let user = auth.currentUser;

        // If page refreshed and currentUser is missing, try re-auth with entered credentials.
        if (!user && email && password) {
            const cred = await auth.signInWithEmailAndPassword(email, password);
            user = cred.user;
        }

        if (!user) {
            setAuthFormState('Sign in first, then verify your email.', 'error', true);
            renderAuthFeedback();
            return;
        }

        await user.reload();
        if (!user.emailVerified) {
            setAuthFormState('Email still not verified. Check inbox/spam, then click the verification link.', 'error', true);
            renderAuthFeedback();
            return;
        }

        await ensureUserProfileDoc(user);
        await loadUserData(user);
        setAuthFormState('', 'info', false);
        navigate('dashboard');
        showToast('Email verified. Welcome to NEXUS!', 'success');
    } catch (err) {
        const msg = mapAuthError(err);
        setAuthFormState(msg, 'error', true);
        renderAuthFeedback();
    }
}

function logOut() {
    auth.signOut();
    state.user = null;
    state.userData = null;
    navigate('landing');
    showToast('Logged out.', 'success');
}

async function loadUserData(firebaseUser) {
    state.user = firebaseUser;
    if (!firebaseUser.emailVerified) {
        state.userData = null;
        return;
    }

    await ensureUserProfileDoc(firebaseUser);
    const doc = await db.collection('users').doc(firebaseUser.uid).get();
    if (doc.exists) {
        state.userData = { id: doc.id, ...doc.data() };
        if (!Array.isArray(state.userData.completedLessons)) {
            state.userData.completedLessons = Array.isArray(state.userData.completedLevels)
                ? [...state.userData.completedLevels]
                : [];
        }

        // --- Streak Logic ---
        const now = new Date();
        const lastLogin = state.userData.lastLogin ? state.userData.lastLogin.toDate() : new Date();
        const diffDays = Math.floor((now - lastLogin) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            state.userData.streak = (state.userData.streak || 0) + 1;
            const s = state.userData.streak;
            if (s >= 3) await unlockAchievement('streak_3');
            if (s >= 7) await unlockAchievement('streak_7');
            if (s >= 30) await unlockAchievement('streak_30');
        } else if (diffDays > 1) {
            state.userData.streak = 1;
        }

        // Update lastLogin
        await db.collection('users').doc(firebaseUser.uid).update({
            lastLogin: firebase.firestore.FieldValue.serverTimestamp(),
            streak: state.userData.streak
        });

        // Mark daily mission eligibility flags (claim is manual from dashboard)
        setDailyProgressFlag('dc_login', true);
        if (state.userData.streak > 1) setDailyProgressFlag('dc_streak', true);
    } else {
        state.userData = null;
    }
}

// ========== GAMIFICATION HELPERS ==========

async function addXP(amount, lessonId) {
    if (!state.user || !state.userData) return;

    const ref = db.collection('users').doc(state.user.uid);

    // Build update object
    const updates = {
        xp: firebase.firestore.FieldValue.increment(amount),
    };

    const completedLessons = Array.isArray(state.userData.completedLessons)
        ? state.userData.completedLessons
        : [];

    if (lessonId && !completedLessons.includes(lessonId)) {
        updates.completedLessons = firebase.firestore.FieldValue.arrayUnion(lessonId);
        // Mark "Complete any lesson" mission as eligible for claim
        setDailyProgressFlag('dc_lesson', true);
    }

    await ref.update(updates);

    // Refresh local state
    const fresh = await ref.get();
    state.userData = { id: fresh.id, ...fresh.data() };

    // Recalculate level
    const newLevel = Math.floor(state.userData.xp / 100) + 1;
    if (newLevel > (state.userData.level || 1)) {
        await ref.update({ level: newLevel });
        state.userData.level = newLevel;
        SoundFX.levelUp();
        showLevelUpModal(newLevel);
        if (newLevel >= 5) await unlockAchievement('level_5');
        if (newLevel >= 10) await unlockAchievement('level_10');
    } else {
        SoundFX.xpGain();
        showToast(`+${amount} XP!`, 'success');
    }

    // â”€â”€ XP milestones
    const xp = state.userData.xp || 0;
    if (xp >= 100) await unlockAchievement('xp_100');
    if (xp >= 500) await unlockAchievement('xp_500');
    if (xp >= 1000) await unlockAchievement('xp_1000');
    if (xp >= 5000) await unlockAchievement('xp_5000');

    // Mark "Earn 50+ XP" mission as eligible for claim
    if (amount >= 50) setDailyProgressFlag('dc_xp50', true);

    // â”€â”€ Lesson milestones
    const lessonsDone = (state.userData.completedLessons || []).length;
    if (lessonsDone >= 1) await unlockAchievement('first_lesson');
    if (lessonsDone >= 5) await unlockAchievement('lessons_5');
    if (lessonsDone >= 10) await unlockAchievement('lessons_10');

    // â”€â”€ Night Owl (studying after midnight)
    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) await unlockAchievement('night_owl');
}



async function unlockAchievement(achId) {
    if (!state.user || !state.userData) return;
    if (state.userData.unlockedAchievements && state.userData.unlockedAchievements.includes(achId)) return;

    await db.collection('users').doc(state.user.uid).update({
        unlockedAchievements: firebase.firestore.FieldValue.arrayUnion(achId)
    });
    state.userData.unlockedAchievements = state.userData.unlockedAchievements || [];
    state.userData.unlockedAchievements.push(achId);

    const ach = ACHIEVEMENTS.find(a => a.id === achId);
    if (ach) {
        SoundFX.badgeUnlock();
        showBadgeToast(ach);
    }
}

// ========== ROUTER ==========

// ========== ROUTER ==========

function navigate(view, params = {}) {
    window.scrollTo(0, 0);
    appEl.innerHTML = '';
    appEl.className = view;

    // Guard: redirect to login if not authenticated or email not verified
    const protectedViews = ['dashboard', 'leaderboard', 'profile', 'courses'];
    if (!state.user && protectedViews.includes(view)) {
        return navigate('login');
    }
    if (state.user && !state.user.emailVerified && protectedViews.includes(view)) {
        setAuthFormState('Please verify your email before continuing.', 'error', true);
        return navigate('login');
    }

    switch (view) {
        case 'landing': renderLanding(); break;
        case 'login': renderAuth('login'); break;
        case 'register': renderAuth('register'); break;
        case 'dashboard': renderDashboard(); break;
        case 'leaderboard': renderLeaderboard(); break;
        case 'profile': renderProfile(); break;
        case 'courses': renderCourses(); break;
        default: renderLanding(); break;
    }
}

// ========== RENDERERS ==========

function renderLanding() {
    appEl.innerHTML = `
        <div class="landing-page animate-fade-in">
            <div class="landing-hero">
                <h1>Master New Skills<br>With Gamified Learning</h1>
                <p style="font-size: 1.25rem; color: var(--text-muted); margin-bottom: 2rem; max-width: 600px;">
                    Earn XP, unlock achievements, and level up your career.
                    Join thousands learning web development, design, and algorithms.
                </p>
                <div class="flex gap-4 justify-center">
                    <button class="btn btn-primary" style="font-size: 1.1rem; padding: 1rem 2.5rem;" onclick="navigate('register')">Get Started Free</button>
                    <button class="btn btn-secondary" style="font-size: 1.1rem; padding: 1rem 2.5rem;" onclick="navigate('login')">Login</button>
                </div>
            </div>
            <div class="landing-features">
                <div class="feature-card"><h3 style="color: var(--primary);"|>🎮 Gamification</h3><p style="color: var(--text-muted); margin-top: 0.5rem;">Earn XP and badges for every lesson completed.</p></div>
                <div class="feature-card"><h3 style="color: var(--secondary);"|>🔥 Streaks</h3><p style="color: var(--text-muted); margin-top: 0.5rem;">Build a daily learning habit and track progress.</p></div>
                <div class="feature-card"><h3 style="color: var(--accent-success);"|>🏆 Leaderboards</h3><p style="color: var(--text-muted); margin-top: 0.5rem;">Compete with others and reach the top 10.</p></div>
            </div>
        </div>
    `;
}

function renderAuth(type) {
    const isLogin = type === 'login';
    const notice = consumeAuthNotice();
    if (notice?.message) {
        setAuthFormState(notice.message, notice.type || 'info', false);
    }

    appEl.innerHTML = `
        <div class="container flex items-center justify-center" style="min-height: 100vh;">
            <div style="background: var(--surface); padding: 2.5rem; border-radius: var(--radius-lg); width: 100%; max-width: 420px; box-shadow: var(--shadow-lg);">
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">⚡</div>
                    <h2>${isLogin ? 'Welcome Back' : 'Create Account'}</h2>
                    <p style="color: var(--text-muted);">${isLogin ? 'Sign in to continue learning' : 'Start your learning journey'}</p>
                </div>
                <form id="authForm">
                    <div id="auth-inline-message" style="display:none;"></div>
                    ${!isLogin ? `
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.4rem; font-weight: 500; font-size: 0.9rem;">Username</label>
                        <input type="text" id="username" required placeholder="e.g. learner42" style="width: 100%; padding: 0.75rem 1rem; border-radius: var(--radius-md); border: 1px solid #e2e8f0; font-family: inherit; font-size: 1rem; transition: var(--transition);">
                    </div>` : ''}
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.4rem; font-weight: 500; font-size: 0.9rem;">Email</label>
                        <input type="email" id="email" required placeholder="you@email.com" style="width: 100%; padding: 0.75rem 1rem; border-radius: var(--radius-md); border: 1px solid #e2e8f0; font-family: inherit; font-size: 1rem; transition: var(--transition);">
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <label style="display: block; margin-bottom: 0.4rem; font-weight: 500; font-size: 0.9rem;">Password</label>
                        <div style="position:relative;">
                            <input type="password" id="password" required minlength="6" placeholder="Min 6 characters" style="width: 100%; padding: 0.75rem 4.8rem 0.75rem 1rem; border-radius: var(--radius-md); border: 1px solid #e2e8f0; font-family: inherit; font-size: 1rem; transition: var(--transition);">
                            ${isLogin ? '<button type="button" id="toggle-password-btn" style="position:absolute;right:0.4rem;top:50%;transform:translateY(-50%);border:0;background:transparent;color:var(--primary);font-weight:700;cursor:pointer;padding:0.35rem 0.55rem;">Show</button>' : ''}
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%; padding: 0.85rem; font-size: 1rem;">${isLogin ? 'Sign In' : 'Create Account'}</button>
                    ${isLogin ? '<button type="button" id="resend-verification-btn" class="btn btn-secondary" style="width: 100%; margin-top: 0.75rem; display:none;">Resend Verification Email</button>' : ''}
                    ${isLogin ? '<button type="button" id="verified-continue-btn" class="btn btn-secondary" style="width: 100%; margin-top: 0.6rem; display:none;">I Verified, Continue</button>' : ''}
                </form>
                <p style="text-align: center; margin-top: 1.5rem; color: var(--text-muted); font-size: 0.9rem;">
                    ${isLogin
            ? `Don't have an account? <a onclick="navigate('register')" style="color: var(--primary); cursor: pointer; font-weight: 600;">Sign Up</a>`
            : `Already have an account? <a onclick="navigate('login')" style="color: var(--primary); cursor: pointer; font-weight: 600;">Sign In</a>`}
                </p>
            </div>
        </div>
    `;

    document.getElementById('authForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        setAuthFormState('', 'info', false);
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        if (isLogin) {
            await logIn(email, password);
        } else {
            const username = document.getElementById('username').value;
            await signUp(username, email, password);
        }
    });

    if (isLogin) {
        const toggleBtn = document.getElementById('toggle-password-btn');
        const passwordInput = document.getElementById('password');
        const resendBtn = document.getElementById('resend-verification-btn');
        const verifiedContinueBtn = document.getElementById('verified-continue-btn');
        const emailInput = document.getElementById('email');

        if (toggleBtn && passwordInput) {
            toggleBtn.addEventListener('click', () => {
                const showing = passwordInput.type === 'text';
                passwordInput.type = showing ? 'password' : 'text';
                toggleBtn.textContent = showing ? 'Show' : 'Hide';
            });
        }

        if (resendBtn) {
            resendBtn.addEventListener('click', resendVerificationEmail);
        }

        if (verifiedContinueBtn) {
            verifiedContinueBtn.addEventListener('click', async () => {
                await checkVerificationAndContinue(emailInput?.value?.trim(), passwordInput?.value || '');
            });
        }
    }

    renderAuthFeedback();
}

function getSidebar(currentView = '') {
    const ud = state.userData || {};
    const avatarHtml = renderAvatarCircle(ud.avatar, '2.8rem');
    const nav = [
        { view: 'dashboard', icon: 'home', label: 'Home' },
        { view: 'courses', icon: 'book-open', label: 'Courses' },
        { view: 'leaderboard', icon: 'trophy', label: 'Scoreboard' },
        { view: 'profile', icon: 'user-circle', label: 'My Profile' },
    ];
    const navHtml = nav.map(n => {
        const isActive = currentView === n.view;
        const action = n.href
            ? `window.location.href='${n.href}'`
            : `navigate('${n.view}')`;
        return `
            <button class="nav-item${isActive ? ' active' : ''}" onclick="${action}">
                <i data-lucide="${n.icon}"></i> ${n.label}
            </button>`;
    }).join('');

    return `
        <nav class="sidebar">
            <div class="sidebar-brand">
                <img src="assets/koro.png" alt="NEXUS Logo" class="sb-brand-logo">
                <span class="sb-brand-text">NEXUS</span>
            </div>
            <div class="nav-links">
                <div style="padding-top: 0.5rem;">${navHtml}</div>
            </div>
            <div class="sidebar-footer">
                <div class="sb-user-row">
                    ${avatarHtml}
                    <div class="sb-user-info">
                        <span class="sb-user-label">Logged in as</span>
                        <span class="sb-username">${esc(ud.username || 'User')}</span>
                    </div>
                </div>
                <button class="sb-logout-btn" onclick="logOut()">
                    <i data-lucide="log-out" style="width:15px;height:15px;"></i> Logout
                </button>
            </div>
        </nav>
    `;
}

function renderAppLayout(content, currentView = '') {
    appEl.innerHTML = `<div class="app-layout">${getSidebar(currentView)}<main class="main-content">${content}</main></div>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Daily challenges definition (seeded — rotate by date)
const DAILY_CHALLENGES = [
    { id: 'dc_login', label: 'Log in today', icon: 'log-in', xp: 5 },
    { id: 'dc_lesson', label: 'Complete any lesson', icon: 'book-open', xp: 20 },
    { id: 'dc_quiz', label: 'Score 80%+ on a quiz', icon: 'brain', xp: 25 },
    { id: 'dc_editor', label: 'Use the code editor', icon: 'code-2', xp: 15 },
    { id: 'dc_profile', label: 'Update your profile', icon: 'user-check', xp: 10 },
    { id: 'dc_streak', label: 'Keep your streak alive', icon: 'flame', xp: 15 },
    { id: 'dc_xp50', label: 'Earn 50+ XP today', icon: 'zap', xp: 20 },
];

function getDailyProgress() {
    try {
        const key = `nexus_daily_progress_${getTodayKey()}`;
        return JSON.parse(localStorage.getItem(key) || '{}');
    } catch {
        return {};
    }
}

function setDailyProgressFlag(id, value = true) {
    const key = `nexus_daily_progress_${getTodayKey()}`;
    const progress = getDailyProgress();
    progress[id] = value;
    localStorage.setItem(key, JSON.stringify(progress));
}

function isDailyChallengeEligible(id) {
    const ud = state.userData || {};
    const progress = getDailyProgress();
    switch (id) {
        case 'dc_login':
            return true;
        case 'dc_streak':
            return (ud.streak || 0) > 1;
        case 'dc_lesson':
        case 'dc_quiz':
        case 'dc_editor':
        case 'dc_profile':
        case 'dc_xp50':
            return !!progress[id];
        default:
            return false;
    }
}

function getTodayKey() {
    if (typeof AuthSync !== 'undefined') return AuthSync.getTodayKey();
    if (window.NEXUSCore && window.NEXUSCore.getLocalTodayKey) {
        return window.NEXUSCore.getLocalTodayKey();
    }
    return new Date().toISOString().slice(0, 10); // Fallback
}

function getDailyChallenges() {
    // Always include login challenge so at least one mission is claimable daily.
    const seed = parseInt(getTodayKey().replace(/-/g, ''));
    const loginChallenge = DAILY_CHALLENGES.find((c) => c.id === 'dc_login');
    const others = DAILY_CHALLENGES
        .filter((c) => c.id !== 'dc_login')
        .sort((a, b) => {
            const ha = (seed * a.id.charCodeAt(3)) % 100;
            const hb = (seed * b.id.charCodeAt(3)) % 100;
            return ha - hb;
        })
        .slice(0, 3);
    return loginChallenge ? [loginChallenge, ...others] : others;
}

async function completeDailyChallenge(id) {
    if (!state.user || !state.userData) return;
    if (!isDailyChallengeEligible(id)) {
        showToast('Complete the mission first to claim this challenge.', 'error');
        return;
    }
    const todayKey = getTodayKey();
    const done = (state.userData.dailyChallenges || {})[todayKey] || [];
    if (done.includes(id)) return;
    const ch = DAILY_CHALLENGES.find(c => c.id === id);
    const fallbackReward = ch ? ch.xp : 0;
    let reward = 0;

    if (typeof AuthSync !== 'undefined') {
        reward = await AuthSync.syncDailyChallenge(id);
    }

    // Fallback path: claim directly if AuthSync returned 0 unexpectedly.
    if (reward <= 0 && state.user?.uid && fallbackReward > 0) {
        try {
            const docRef = db.collection('users').doc(state.user.uid);
            const snap = await docRef.get();
            if (snap.exists) {
                const data = snap.data() || {};
                const remoteDone = (data.dailyChallenges || {})[todayKey] || [];
                if (!remoteDone.includes(id)) {
                    await docRef.update({
                        [`dailyChallenges.${todayKey}`]: firebase.firestore.FieldValue.arrayUnion(id),
                        xp: firebase.firestore.FieldValue.increment(fallbackReward)
                    });
                    reward = fallbackReward;
                }
            }
        } catch (e) {
            console.error('Daily challenge fallback claim failed:', e);
        }
    }

    if (reward > 0) {
        state.userData.dailyChallenges = state.userData.dailyChallenges || {};
        state.userData.dailyChallenges[todayKey] = [...done, id];
        state.userData.xp = (state.userData.xp || 0) + reward;
        showToast(`+${reward} XP — "${ch ? ch.label : 'Challenge'}" done! ✅`, 'success');
        renderDashboard();
    } else {
        showToast('Claim failed. Please refresh and try again.', 'error');
    }
}

// â”€â”€ Weak Areas helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function getWeakAreas() {
    try {
        return JSON.parse(localStorage.getItem('nexus_weak_areas') || '{}');
    } catch { return {}; }
}

function renderWeakAreasHtml() {
    const data = getWeakAreas();
    const topics = Object.entries(data)
        .map(([topic, counts]) => ({ topic, quiz: counts.quiz || 0, drag: counts.drag || 0, total: (counts.quiz || 0) + (counts.drag || 0) }))
        .filter(t => t.total > 0)
        .sort((a, b) => b.total - a.total);

    if (topics.length === 0) {
        return `
            <div class="wa-empty">
                <span style="font-size:2rem;">🎯</span>
                <p>No weak areas yet!<br><span style="font-size:0.8rem;opacity:0.6;">Complete quizzes and challenges to see your analysis.</span></p>
            </div>`;
    }

    const maxTotal = topics[0].total;
    return `
        <p class="wa-subtitle">Topics where you struggled most — based on wrong quiz &amp; challenge answers.</p>
        <div class="wa-list">
            ${topics.slice(0, 8).map((t, i) => {
        const pct = Math.round(t.total / maxTotal * 100);
        const severity = t.total >= 5 ? 'wa-sev-high' : t.total >= 3 ? 'wa-sev-mid' : 'wa-sev-low';
        return `
                <div class="wa-item" style="--wa-delay:${i * 0.07}s;">
                    <div class="wa-item-top">
                        <span class="wa-topic">${t.topic}</span>
                        <div class="wa-badges">
                            ${t.quiz > 0 ? `<span class="wa-badge wa-badge-quiz">Quiz ×${t.quiz}</span>` : ''}
                            ${t.drag > 0 ? `<span class="wa-badge wa-badge-drag">Challenge ×${t.drag}</span>` : ''}
                        </div>
                        <span class="wa-count ${severity}">${t.total} mistake${t.total > 1 ? 's' : ''}</span>
                    </div>
                    <div class="wa-bar-track">
                        <div class="wa-bar-fill ${severity}" data-pct="${pct}"></div>
                    </div>
                </div>`;
    }).join('')}
        </div>
        ${topics.length > 8 ? `<p style="font-size:0.78rem;color:var(--text-muted);margin-top:0.75rem;text-align:center;">+${topics.length - 8} more topics</p>` : ''}
    `;
}

function toggleWeakAreas(btn) {
    const panel = document.getElementById('wa-panel');
    const chevron = btn.querySelector('.wa-chevron');
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
        requestAnimationFrame(() => { panel.style.maxHeight = '0'; panel.style.opacity = '0'; });
        setTimeout(() => { panel.style.display = 'none'; }, 320);
        btn.setAttribute('aria-expanded', 'false');
        chevron.style.transform = '';
    } else {
        panel.style.display = 'block';
        panel.style.maxHeight = '0';
        panel.style.opacity = '0';
        requestAnimationFrame(() => {
            panel.style.maxHeight = panel.scrollHeight + 8 * 50 + 'px';
            panel.style.opacity = '1';
            // Animate bars
            setTimeout(() => {
                panel.querySelectorAll('.wa-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.pct + '%';
                });
            }, 80);
        });
        btn.setAttribute('aria-expanded', 'true');
        chevron.style.transform = 'rotate(180deg)';
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

function renderDashboard() {
    const ud = state.userData || {};
    const xp = ud.xp || 0;
    const streak = ud.streak || 0;
    const level = ud.level || 1;
    const todayKey = getTodayKey();
    const doneChallenges = (ud.dailyChallenges || {})[todayKey] || [];
    const todayChallenges = getDailyChallenges();
    const doneCount = todayChallenges.filter(c => doneChallenges.includes(c.id)).length;
    const xpToNext = 100 - (xp % 100);

    const html = `
        <div class="dashboard-overview animate-fade-in">

            <!-- Page Header -->
            <div class="dash-header">
                <div>
                    <h1 class="dash-greeting">Welcome back, <span>${esc(ud.username || 'Scholar')}</span></h1>
                    <p style="color:var(--text-muted);margin-top:0.25rem;">Here's your progress today</p>
                </div>
                <div class="dash-date">${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
            </div>

            <!-- Stat Chips -->
            <div class="dash-chips">
                <div class="dash-chip">
                    <i data-lucide="zap" style="color:#6366f1;"></i>
                    <div>
                        <div class="chip-val">${xp.toLocaleString()}</div>
                        <div class="chip-label">Total XP</div>
                    </div>
                </div>
                <div class="dash-chip">
                    <i data-lucide="flame" style="color:#f59e0b;"></i>
                    <div>
                        <div class="chip-val">${streak}</div>
                        <div class="chip-label">Day Streak</div>
                    </div>
                </div>
                <div class="dash-chip">
                    <i data-lucide="award" style="color:#a855f7;"></i>
                    <div>
                        <div class="chip-val">Lv. ${level}</div>
                        <div class="chip-label">Current Level</div>
                    </div>
                </div>
                <div class="dash-chip">
                    <i data-lucide="check-circle" style="color:#10b981;"></i>
                    <div>
                        <div class="chip-val">${doneCount}/${todayChallenges.length}</div>
                        <div class="chip-label">Daily Done</div>
                    </div>
                </div>
            </div>

            <!-- Your Progress card -->
            <div class="dash-progress-card">
                <div class="dpc-header">
                    <div>
                        <h3 style="margin:0;">Your Progress</h3>
                        <p style="color:var(--text-muted);font-size:0.85rem;margin-top:0.2rem;">Level ${level} &rarr; ${xpToNext} XP to next level</p>
                    </div>
                    <span class="dpc-badge">Lv. ${level}</span>
                </div>
                <div class="progress-container" style="margin-top:1rem;height:10px;">
                    <div class="progress-bar" style="width:${(xp % 100)}%"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);margin-top:0.4rem;">
                    <span>${xp % 100} / 100 XP</span>
                    <span>${xpToNext} XP to go</span>
                </div>

                <!-- Statistics / Weak Areas toggle -->
                <button class="wa-toggle-btn" onclick="toggleWeakAreas(this)" aria-expanded="false">
                    <i data-lucide="bar-chart-2" style="width:15px;height:15px;"></i>
                    Statistics &amp; Weak Areas
                    <i data-lucide="chevron-down" class="wa-chevron" style="width:14px;height:14px;margin-left:auto;"></i>
                </button>
                <div class="wa-panel" id="wa-panel" style="display:none;">
                    ${renderWeakAreasHtml()}
                </div>
            </div>

            <!-- Daily Challenges -->
            <div class="daily-challenges-section">
                <div class="dc-section-header">
                    <div style="display:flex;align-items:center;gap:0.6rem;">
                        <i data-lucide="calendar-check" style="color:#f59e0b;width:20px;height:20px;"></i>
                        <h3 style="margin:0;">Daily Challenges</h3>
                    </div>
                    <span class="dc-reset-label">Resets at midnight</span>
                </div>
                <div class="dc-grid">
                    ${todayChallenges.map(ch => {
        const done = doneChallenges.includes(ch.id);
        const eligible = isDailyChallengeEligible(ch.id);
        return `
                        <div class="dc-card ${done ? 'dc-done' : ''}"> 
                            <div class="dc-icon-wrap">
                                <i data-lucide="${ch.icon}"></i>
                            </div>
                            <div class="dc-info">
                                <div class="dc-title">${ch.label}</div>
                                <div class="dc-xp">+${ch.xp} XP</div>
                            </div>
                            <button class="dc-btn ${done ? 'dc-btn-done' : ''}" 
                                    onclick="completeDailyChallenge('${ch.id}')" 
                                    ${(done || !eligible) ? 'disabled' : ''}>
                                ${done
                ? '<i data-lucide="check" style="width:14px;height:14px;"></i> Done'
                : (eligible
                    ? '<i data-lucide="plus" style="width:14px;height:14px;"></i> Claim'
                    : '<i data-lucide="lock" style="width:14px;height:14px;"></i> Complete Mission')}
                            </button>
                        </div>`;
    }).join('')}
                </div>
            </div>

        </div>
    `;
    renderAppLayout(html, 'dashboard');
}



async function renderCourses() {
    const ud = state.userData || {};
    const html = `
        <div class="courses-explorer animate-fade-in">
            <div class="explorer-header">
                <div>
                    <h1 class="explorer-title">Course Explorer</h1>
                    <p class="explorer-subtitle">Choose your next mission and master new digital dimensions.</p>
                </div>
                <div class="explorer-filters">
                    <button class="filter-btn active">All Missions</button>
                    <button class="filter-btn">Web Dev</button>
                    <button class="filter-btn">Programming</button>
                    <button class="filter-btn">Design</button>
                </div>
            </div>

            <div class="course-grid">
                ${NEXUS_COURSES.map(course => {
        const isLocked = course.isLocked;
        return `
                    <div class="course-card ${isLocked ? 'locked' : ''}" style="--course-color: ${course.color}">
                        ${course.isNew ? '<span class="course-new-badge">NEW</span>' : ''}
                        ${course.beginnerRecommended ? '<span class="course-beginner-badge">Beginner Recommended</span>' : ''}
                        <div class="course-icon-wrap" style="background: ${course.color}20; color: ${course.color}">
                            <i data-lucide="${course.icon}"></i>
                        </div>
                        <div class="course-content">
                            <div class="course-tag">${course.tag}</div>
                            <h3 class="course-title">${course.title}</h3>
                            <p class="course-desc">${course.description}</p>
                            
                            <div class="course-meta">
                                <div class="c-meta-item"><i data-lucide="zap"></i> ${course.xp} XP</div>
                                <div class="c-meta-item"><i data-lucide="bar-chart"></i> ${course.level}</div>
                            </div>

                            <button class="course-btn" 
                                    onclick="${isLocked ? '' : (course.href ? `window.location.href='${course.href}'` : `showToast('Launching mission: ${course.title}...','success')`)}"
                                    ${isLocked ? 'disabled' : ''}>
                                ${isLocked ? '<i data-lucide="lock" style="width:14px;height:14px;"></i> Locked' : 'Start Mission &rarr;'}
                            </button>
                        </div>
                        ${isLocked ? '<div class="lock-overlay"><i data-lucide="lock"></i> Complete previous quests to unlock</div>' : ''}
                    </div>
                    `;
    }).join('')}
            </div>
        </div>
    `;
    renderAppLayout(html, 'courses');
}

async function renderLeaderboard() {
    renderAppLayout(`
        <div class="lb-loading">
            <div class="lb-spinner"></div>
            <p style="color:var(--text-muted);margin-top:1rem;">Loading leaderboard…</p>
        </div>`, 'leaderboard');

    try {
        const snapshot = await db.collection('users').orderBy('xp', 'desc').limit(10).get();
        const users = [];
        snapshot.forEach(doc => users.push({ id: doc.id, ...doc.data() }));

        const maxXP = users.length ? (users[0].xp || 1) : 1;
        const myUid = state.user ? state.user.uid : null;
        const myRank = users.findIndex(u => u.id === myUid) + 1;
        const medals = ['🥇', '🥈', '🥉'];
        const podiumColors = ['#fbbf24', '#94a3b8', '#cd7c4b'];
        const podiumGradients = [
            'linear-gradient(to bottom, #f59e0b, #fbbf24)',
            'linear-gradient(to bottom, #64748b, #94a3b8)',
            'linear-gradient(to bottom, #92400e, #cd7c4b)'
        ];
        const podiumGlows = [
            '0 0 40px rgba(245,158,11,0.6)',
            '0 0 30px rgba(148,163,184,0.4)',
            '0 0 30px rgba(205,124,75,0.4)'
        ];
        const podiumHeights = ['110px', '80px', '65px']; // 1st tallest, then 2nd, 3rd

        // Topâ€‘3 podium — visual order: 2nd | 1st | 3rd
        const top3 = users.slice(0, 3);
        const podiumSlots = top3.length >= 3
            ? [{ u: top3[1], ri: 1 }, { u: top3[0], ri: 0 }, { u: top3[2], ri: 2 }]
            : top3.map((u, ri) => ({ u, ri }));

        const podiumHtml = top3.length >= 2 ? `
            <div class="lb-podium">
                ${podiumSlots.map(({ u, ri }, vi) => {
            const isMe = u.id === myUid;
            const av = getAvatar(u.avatar);
            return `
                    <div class="lb-podium-slot" style="--slot-delay:${vi * 0.15}s;">
                        <div class="lb-podium-medal">${medals[ri]}</div>
                        <div class="lb-podium-avatar ${isMe ? 'lb-me-ring' : ''}"
                             style="border-color:${podiumColors[ri]};box-shadow:${podiumGlows[ri]};color:${podiumColors[ri]};">
                            <img src="${av.img}" alt="${av.label}">
                        </div>
                        <div class="lb-podium-name ${isMe ? 'lb-me-name' : ''}">${esc(u.username || 'Anon')}${isMe ? ' (You)' : ''}</div>
                        <div class="lb-podium-xp" style="color:${podiumColors[ri]};">${(u.xp || 0).toLocaleString()} XP</div>
                        <div class="lb-podium-base" style="height:${podiumHeights[ri]};background:${podiumGradients[ri]};border-color:${podiumColors[ri]};opacity:0.9;">
                            <span style="color:white;font-size:1.4rem;font-weight:900;text-shadow:0 2px 4px rgba(0,0,0,0.3);">${ri + 1}</span>
                        </div>
                    </div>`;
        }).join('')}
            </div>` : '';

        // Full ranked list
        const listHtml = users.map((u, i) => {
            const isMe = u.id === myUid;
            const pct = Math.round((u.xp || 0) / maxXP * 100);
            const av = getAvatar(u.avatar);
            const rankCell = i < 3
                ? `<span style="font-size:1.3rem;">${medals[i]}</span>`
                : `<span class="lb-rank-num">${i + 1}</span>`;
            const barColor = isMe ? '#6366f1' : i === 0 ? '#f59e0b' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7c4b' : '#4ade80';
            return `
            <div class="lb-row ${isMe ? 'lb-row-me' : ''}" style="--row-delay:${i * 0.07}s;">
                <div class="lb-rank-cell">${rankCell}</div>
                <div class="lb-avatar-sm"><img src="${av.img}" alt="${av.label}"></div>
                <div class="lb-user-info">
                    <div class="lb-username ${isMe ? 'lb-me-name' : ''}">
                        ${esc(u.username || 'Anonymous')}
                        ${isMe ? '<span class="lb-you-tag">YOU</span>' : ''}
                    </div>
                    <div class="lb-xp-bar-wrap">
                        <div class="lb-xp-bar"
                             style="--bar-pct:${pct}%;--bar-color:${barColor};--bar-delay:${0.4 + i * 0.07}s;"></div>
                    </div>
                </div>
                <div class="lb-xp-score" style="color:${isMe ? '#818cf8' : 'var(--accent-warning)'};">
                    ${(u.xp || 0).toLocaleString()} XP
                </div>
            </div>`;
        }).join('');

        const html = `
            <div class="lb-header animate-fade-in">
                <h1 class="lb-title">🏆 Leaderboard</h1>
                <p class="lb-subtitle">Top ${users.length} scholars this season${myRank ? ` &middot; You are <strong>#${myRank}</strong>` : ''}</p>
            </div>
            ${podiumHtml}
            <div class="lb-list">
                ${listHtml || '<p class="lb-empty">No users yet — be the first!</p>'}
            </div>
        `;

        renderAppLayout(html, 'leaderboard');

        // Trigger bar animations after paint
        requestAnimationFrame(() => {
            document.querySelectorAll('.lb-xp-bar').forEach(b => b.classList.add('lb-bar-animate'));
        });

    } catch (err) {
        showToast('Failed to load leaderboard: ' + err.message, 'error');
    }
}

async function saveProfileChanges() {
    if (!state.user || !state.userData) return;

    // Get selected avatar
    const selectedAvEl = document.querySelector('.avatar-option.selected');
    const selectedAvatar = selectedAvEl ? selectedAvEl.dataset.id : (state.userData.avatar || 'av1');

    const updates = {
        username: document.getElementById('p_username').value,
        gender: document.getElementById('p_gender').value,
        phone: document.getElementById('p_phone').value,
        birthday: document.getElementById('p_birthday').value,
        language: document.getElementById('p_language').value,
        country: document.getElementById('p_country').value,
        avatar: selectedAvatar,
    };

    if (!updates.username.trim()) return showToast('Username cannot be empty', 'error');

    try {
        await db.collection('users').doc(state.user.uid).update(updates);
        state.userData = { ...state.userData, ...updates };
        await unlockAchievement('profile_set');
        setDailyProgressFlag('dc_profile', true);
        showToast('Profile updated! 🎉', 'success');
        // Refresh local avatar preview
        const headerAv = document.getElementById('profile-header-avatar');
        if (headerAv) {
            const av = getAvatar(selectedAvatar);
            headerAv.src = av.img;
            headerAv.alt = av.label;
            headerAv.title = av.label;
        }
    } catch (err) {
        console.error(err);
        showToast('Error updating profile: ' + err.message, 'error');
    }
}

function selectAvatar(el) {
    document.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
    // Live-update the header preview
    const avId = el.dataset.id;
    const av = getAvatar(avId);
    const headerAv = document.getElementById('profile-header-avatar');
    if (headerAv) {
        headerAv.src = av.img;
        headerAv.alt = av.label;
        headerAv.title = av.label;
    }
}

function renderProfile() {
    const ud = state.userData || {};
    const xp = ud.xp || 0;
    const level = ud.level || 1;
    const streak = ud.streak || 1;
    const completed = ud.completedLessons || ud.completedLevels || [];
    const achievements = ud.unlockedAchievements || [];

    const html = `
        <div class="profile-header animate-fade-in" style="margin-bottom: 2rem;">
            <img id="profile-header-avatar" src="${getAvatar(ud.avatar).img}" alt="${getAvatar(ud.avatar).label}" title="${getAvatar(ud.avatar).label}" style="width:5.5rem;height:5.5rem;border-radius:50%;object-fit:cover;flex-shrink:0;border:3px solid rgba(255,255,255,0.25);box-shadow:0 0 32px rgba(0,0,0,0.6);"/>
            <div>
                <h1 style="color: white; margin-bottom: 0.25rem;">${esc(ud.username || 'Learner')}</h1>
                <p style="opacity: 0.9;">Level ${level} Scholar</p>
                <p style="opacity: 0.7; font-size: 0.875rem; margin-top: 0.5rem;" title="User ID: ${esc(ud.id)}">${esc(ud.email || '')}</p>
            </div>
        </div>

        <div class="grid grid-cols-2 animate-fade-in" style="gap: 2rem; padding-bottom: 3rem;">
            
            <!-- Personal Info Column (includes Avatar Picker) -->
            <div class="stat-card">
                 <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 1rem;">
                    <h3 style="margin: 0;">Personal Info</h3>
                    <button class="btn btn-primary" onclick="saveProfileChanges()" style="padding: 0.5rem 1rem; font-size: 0.9rem;">💾 Save</button>
                 </div>
                 
                 <form id="profileForm" onsubmit="event.preventDefault(); saveProfileChanges();">
                    <div class="form-group">
                        <label class="block text-sm text-muted mb-1">Display Name</label>
                        <input type="text" id="p_username" value="${esc(ud.username || '')}" class="form-input" placeholder="Your Name">
                    </div>

                    <div class="form-group">
                        <label class="block text-sm text-muted mb-1">Gender</label>
                         <select id="p_gender" class="form-input">
                            <option value="" disabled ${!ud.gender ? 'selected' : ''}>Select Gender</option>
                            <option value="Male" ${ud.gender === 'Male' ? 'selected' : ''}>Male</option>
                            <option value="Female" ${ud.gender === 'Female' ? 'selected' : ''}>Female</option>
                            <option value="Other" ${ud.gender === 'Other' ? 'selected' : ''}>Other</option>
                            <option value="Prefer not to say" ${ud.gender === 'Prefer not to say' ? 'selected' : ''}>Prefer not to say</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label class="block text-sm text-muted mb-1">Email</label>
                        <input type="email" value="${esc(ud.email || '')}" class="form-input" disabled style="opacity: 0.5; cursor: not-allowed; background: rgba(0,0,0,0.3);">
                    </div>

                    <div class="form-group">
                        <label class="block text-sm text-muted mb-1">Phone Number</label>
                        <input type="tel" id="p_phone" value="${esc(ud.phone || '')}" class="form-input" placeholder="+1 234 567 8900">
                    </div>

                    <div class="form-group">
                        <label class="block text-sm text-muted mb-1">Birthday</label>
                        <input type="date" id="p_birthday" value="${esc(ud.birthday || '')}" class="form-input">
                    </div>

                    <div class="form-group">
                        <label class="block text-sm text-muted mb-1">Language</label>
                        <input type="text" id="p_language" value="${esc(ud.language || '')}" class="form-input" placeholder="e.g. English, Spanish">
                    </div>

                    <div class="form-group">
                        <label class="block text-sm text-muted mb-1">Country</label>
                        <input type="text" id="p_country" value="${esc(ud.country || '')}" class="form-input" placeholder="e.g. United States">
                    </div>

                    <!-- Avatar Picker Subsection -->
                    <div style="margin-top: 1.75rem; padding-top: 1.25rem; border-top: 1px solid rgba(255,255,255,0.07);">
                        <h4 style="margin: 0 0 1rem; font-size: 0.95rem; font-weight: 700; display: flex; align-items: center; gap: 0.5rem;">
                            🎨 <span>Choose Your Avatar</span>
                        </h4>
                        <div class="avatar-picker-grid">
                            ${AVATARS.map(av => `
                                <div class="avatar-option ${ud.avatar === av.id || (!ud.avatar && av.id === 'av1') ? 'selected' : ''}"
                                     data-id="${av.id}"
                                     title="${av.label}"
                                     onclick="selectAvatar(this)">
                                    <img src="${av.img}" alt="${av.label}" loading="lazy"/>
                                    <small>${av.label}</small>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                 </form>
            </div>

            <!-- Stats & Achievements Column -->
            <div style="display: flex; flex-direction: column; gap: 2rem;">
            
                <div class="stat-card">
                    <h3>Your Stats</h3>
                    <div style="margin-top: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem;">
                        <div>
                            <div class="flex justify-between" style="font-size: 0.9rem; margin-bottom: 0.3rem;"><span>Total XP</span><span>${xp}</span></div>
                            <div class="progress-container"><div class="progress-bar" style="width: ${Math.min(xp / 5000 * 100, 100)}%"></div></div>
                        </div>
                        <div>
                            <div class="flex justify-between" style="font-size: 0.9rem; margin-bottom: 0.3rem;"><span>Streak</span><span>${streak} Days</span></div>
                            <div class="progress-container warning"><div class="progress-bar" style="width: ${Math.min(streak * 10, 100)}%"></div></div>
                        </div>
                        <div>
                            <div class="flex justify-between" style="font-size: 0.9rem; margin-bottom: 0.3rem;"><span>Levels Completed</span><span>${completed.length}</span></div>
                            <div class="progress-container success"><div class="progress-bar" style="width: ${Math.min(completed.length * 10, 100)}%"></div></div>
                        </div>
                    </div>
                </div>

                <div class="stat-card">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.25rem;border-bottom:1px solid rgba(255,255,255,0.05);padding-bottom:0.75rem;">
                        <h3 style="margin:0;">🏆 Badges</h3>
                        <span style="font-size:0.8rem;color:var(--text-muted);">${achievements.length} / ${ACHIEVEMENTS.length} unlocked</span>
                    </div>
                    <!-- Rarity Legend -->
                    <div style="display:flex;gap:0.75rem;flex-wrap:wrap;margin-bottom:1.25rem;">
                        ${Object.entries(RARITY).map(([k, r]) => `<span style="font-size:0.72rem;font-weight:700;color:${r.color};letter-spacing:0.05em;">${r.label.toUpperCase()}</span>`).join('<span style="color:rgba(255,255,255,0.15);"></span>')}
                    </div>
                    <div class="badge-showcase-grid">
                        ${ACHIEVEMENTS.map(ach => {
        const unlocked = achievements.includes(ach.id);
        const r = RARITY[ach.rarity] || RARITY.common;
        return `
                            <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}" title="${ach.desc}"
                                 style="${unlocked ? `border-color:${r.color};box-shadow:${r.glow};background:${r.bg};` : ''}">
                                <div class="badge-icon-wrap" style="${unlocked ? `text-shadow:${r.glow};` : ''}">
                                    <span class="badge-icon">${unlocked ? ach.icon : '🔒'}</span>
                                </div>
                                <div class="badge-info">
                                    <div class="badge-name" style="color:${unlocked ? r.color : 'var(--text-muted)'}">${unlocked ? ach.name : '???'}</div>
                                    <div class="badge-rarity" style="color:${r.color};opacity:${unlocked ? 1 : 0.4};">${r.label}</div>
                                    ${unlocked ? `<div class="badge-desc">${ach.desc}</div>` : '<div class="badge-desc" style="filter:blur(3px);user-select:none;">Complete to reveal</div>'}
                                </div>
                            </div>`;
    }).join('')}
                    </div>
                </div>

            </div>
        </div>
    `;
    renderAppLayout(html);
}




// ========== UTILS ==========

function showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';

    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'celebrate') icon = '🎉';

    el.innerHTML = `<span>${icon}</span> <span>${msg}</span>`;
    container.appendChild(el);

    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.3s ease';
        setTimeout(() => el.remove(), 300);
    }, 3000);
}

// ========== INIT ==========

function getRequestedInitialView() {
    const target = sessionStorage.getItem('nexusTargetView');
    if (target === 'courses') {
        sessionStorage.removeItem('nexusTargetView');
        return 'courses';
    }
    if (window.location.hash === '#courses') return 'courses';
    return 'dashboard';
}

// Listen for auth state changes (handles page refresh)
auth.onAuthStateChanged(async (user) => {
    try {
        if (user) {
            await user.reload();
            if (!user.emailVerified) {
                state.user = user;
                state.userData = null;
                setAuthFormState('Please verify your email before continuing.', 'error', true);
                if (!appEl.innerHTML || appEl.className !== 'login') {
                    navigate('login');
                } else {
                    renderAuthFeedback();
                }
                return;
            }

            await ensureUserProfileDoc(user);
            await loadUserData(user);
            const initialView = getRequestedInitialView();
            // Only navigate if app is empty (initial load)
            if (!appEl.innerHTML || appEl.className === 'landing' || appEl.className === 'login' || appEl.className === 'register') {
                navigate(initialView);
            }
        } else {
            state.user = null;
            state.userData = null;
            navigate('landing');
        }
    } catch (err) {
        console.error('Auth state handling failed:', err);
        showToast(mapAuthError(err), 'error');
        state.user = null;
        state.userData = null;
        navigate('login');
    }
});



