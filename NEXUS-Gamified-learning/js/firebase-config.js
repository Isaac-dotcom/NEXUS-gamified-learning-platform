/**
 * Firebase Configuration & Initialization
 * NEXUS - Gamified Learning Platform
 */

const firebaseConfig = {
    apiKey: "AIzaSyAD5S6q2qWS-BGxtRZ8zYD_XFkJ4OYoWlA",
    authDomain: "nexus-1498.firebaseapp.com",
    projectId: "nexus-1498",
    storageBucket: "nexus-1498.firebasestorage.app",
    messagingSenderId: "17708973729",
    appId: "1:17708973729:web:2883ffb1ce2e33df1abae0",
    measurementId: "G-NDJ5KQP3WL"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firebase Services
const auth = firebase.auth();
const db = firebase.firestore();

console.log('Firebase initialized successfully');
