/**
 * AuthSync - Firebase Sync Utility
 * Bridges local state with Firestore persistence
 */

const AuthSync = {
    user: null,
    isInitialized: false,

    async init(callback) {
        if (typeof auth === 'undefined' || typeof db === 'undefined') {
            console.error("AuthSync: Firebase not initialized properly.");
            return;
        }

        auth.onAuthStateChanged(async (user) => {
            this.user = user;
            this.isInitialized = true;

            if (user) {
                await user.reload();
                if (!user.emailVerified) {
                    console.warn("AuthSync: Unverified user blocked.");
                    this.redirectUnverified();
                    if (callback) callback(null);
                    return;
                }
                console.log("AuthSync: User logged in", user.email);
                const cloudData = await this.loadFromCloud();
                if (callback) callback(cloudData);
            } else {
                console.log("AuthSync: No user logged in");
                this.redirectUnauthenticated();
                if (callback) callback(null);
            }
        });
    },

    protectedPages: new Set([
        'html-course.html',
        'combat.html',
        'css-combat.html',
        'js-combat.html',
        'css-course.html',
        'flow-controller.html',
        'system-decomposer.html',
        'code-quest.html'
    ]),

    isProtectedPage() {
        const path = (window.location.pathname || '').toLowerCase();
        const page = path.split('/').pop();
        return this.protectedPages.has(page);
    },

    redirectUnauthenticated() {
        if (!this.isProtectedPage()) return;
        sessionStorage.setItem('nexusAuthNotice', JSON.stringify({
            message: 'Please sign in to continue.',
            type: 'error'
        }));
        window.location.href = 'index.html';
    },

    redirectUnverified() {
        if (!this.isProtectedPage()) return;
        sessionStorage.setItem('nexusAuthNotice', JSON.stringify({
            message: 'Please verify your email before continuing.',
            type: 'error'
        }));
        window.location.href = 'index.html';
    },

    async loadFromCloud() {
        if (!this.user || !this.user.emailVerified) return null;
        try {
            const doc = await db.collection('users').doc(this.user.uid).get();
            return doc.exists ? doc.data() : null;
        } catch (e) {
            console.error("AuthSync: Error loading cloud data", e);
            return null;
        }
    },

    async syncXP(amount) {
        if (!this.user || !this.user.emailVerified) return;
        try {
            await db.collection('users').doc(this.user.uid).update({
                xp: firebase.firestore.FieldValue.increment(amount)
            });
        } catch (e) {
            console.error("AuthSync: Error syncing XP", e);
        }
    },

    async syncLessonCompletion(lessonId) {
        if (!this.user || !this.user.emailVerified) return;
        try {
            await db.collection('users').doc(this.user.uid).update({
                completedLessons: firebase.firestore.FieldValue.arrayUnion(lessonId)
            });
        } catch (e) {
            console.error("AuthSync: Error syncing lesson completion", e);
        }
    },

    async syncProgress(fullState, weakAreas = null) {
        if (!this.user || !this.user.emailVerified) return;
        // Mapping local state to Firestore schema
        const updates = {
            xp: fullState.xp || 0,
            level: fullState.level || 1,
            streak: fullState.streak || 0,
            completedLessons: fullState.completed || []
        };

        if (weakAreas) {
            updates.weakAreas = weakAreas;
        }

        try {
            await db.collection('users').doc(this.user.uid).update(updates);
        } catch (e) {
            console.error("AuthSync: Error syncing full progress", e);
        }
    },

    /**
     * Get a consistent date key 'YYYY-MM-DD' in local time
     */
    getTodayKey() {
        const d = new Date();
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
    },

    challengesPool: [
        { id: 'dc_login', xp: 5 },
        { id: 'dc_lesson', xp: 20 },
        { id: 'dc_quiz', xp: 25 },
        { id: 'dc_editor', xp: 15 },
        { id: 'dc_profile', xp: 10 },
        { id: 'dc_streak', xp: 15 },
        { id: 'dc_xp50', xp: 20 },
    ],

    async syncDailyChallenge(challengeId) {
        if (!this.user || !this.user.emailVerified) return 0;
        const todayKey = this.getTodayKey();

        try {
            const docRef = db.collection('users').doc(this.user.uid);
            const doc = await docRef.get();
            if (!doc.exists) return 0;

            const userData = doc.data();
            const done = (userData.dailyChallenges || {})[todayKey] || [];
            if (done.includes(challengeId)) return 0;

            const ch = this.challengesPool.find(c => c.id === challengeId);
            const xpReward = ch ? ch.xp : 0;

            const path = `dailyChallenges.${todayKey}`;
            await docRef.update({
                [path]: firebase.firestore.FieldValue.arrayUnion(challengeId),
                xp: firebase.firestore.FieldValue.increment(xpReward)
            });

            console.log(`AuthSync: Challenge ${challengeId} synced. Reward: ${xpReward} XP`);
            return xpReward;
        } catch (e) {
            console.error("AuthSync: Error syncing challenge", e);
            return 0;
        }
    }
};

// Enforce auth/verification on protected standalone pages
if (typeof auth !== 'undefined') {
    auth.onAuthStateChanged(async (user) => {
        if (!AuthSync.isProtectedPage()) return;
        if (!user) {
            AuthSync.redirectUnauthenticated();
            return;
        }
        await user.reload();
        if (!user.emailVerified) {
            AuthSync.redirectUnverified();
        }
    });
}
