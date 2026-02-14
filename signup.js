import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// PASTE YOUR COPIED CONFIG HERE
const firebaseConfig = {
    apiKey: "AIzaSyA79SYs5IOInKwO4kfkoJZjF17cchw9aoQ",
    authDomain: "nsksignup.firebaseapp.com",
    projectId: "nsksignup",
    storageBucket: "nsksignup.firebasestorage.app",
    messagingSenderId: "322005877162",
    appId: "1:322005877162:web:76f83f86a811703b4eabd3",
    measurementId: "G-N9RE7BM2MS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// --- Handle UI Toggling ---
// We attach it to the window object so the HTML 'onclick' can see it
window.toggleForms = () => {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    loginForm.classList.toggle('hidden');
    signupForm.classList.toggle('hidden');
};

// --- Sign Up Logic ---
document.getElementById('signup-btn').addEventListener('click', async () => {
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        console.log("Registered:", userCredential.user);
        alert("Account Created successfully!");
    } catch (error) {
        console.error("Signup Error:", error.code);
        alert(error.message);
    }
});

// --- Login Logic ---
document.getElementById('login-btn').addEventListener('click', async () => {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        alert("Login Success!");
        window.location.href = "main/dashboard.html";
    } catch (error) {
        console.error("Login Error:", error.code);
        alert("Login Failed: " + error.message);
    }
});