  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

  // TODO: Replace with your actual Firebase project 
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

  // --- Sign Up Logic ---
  document.getElementById('signup-btn').addEventListener('click', async () => {
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const username = document.getElementById('signup-name').value;

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password, username);
        alert("Account Created! Welcome " + userCredential.user.email);
    } catch (error) {
        alert(error.message);
    }
  });

  // --- Login Logic ---
  document.getElementById('login-btn').addEventListener('click', async () => {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        alert("Success! Redirecting...");
         window.location.href = "main/dashboard.html";
    } catch (error) {
        alert("Error: " + error.message);
    }
  });

  // --- where the stuff thingy for the dashboard goes

  document.getElementById()
  
