import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
  signInWithPopup,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

/* =========================
   FIREBASE CONFIG
========================= */
const firebaseConfig = {
  apiKey: "AIzaSyAMPtSVC3ClwyICJ4JpExGbw4dtBfNEnJg",
  authDomain: "nsk-register.firebaseapp.com",
  projectId: "nsk-register",
  storageBucket: "nsk-register.firebasestorage.app",
  messagingSenderId: "990675719746",
  appId: "1:990675719746:web:f15ba2825e76956f3bffdb"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


/* =========================
   PROVIDERS SETUP
========================= */
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

const facebookProvider = new FacebookAuthProvider();

const outlookProvider = new OAuthProvider('microsoft.com');
outlookProvider.setCustomParameters({ prompt: "select_account" });

/* =========================
   UI HELPERS
========================= */
function notify(title, message) {
  if (window.showAlert) {
    window.showAlert(title, message);
  } else {
    alert(`${title}: ${message}`);
  }
}

function redirect(url) {
  setTimeout(() => {
    window.location.href = url;
  }, 2000);
}

/* =========================
   AUTH FUNCTIONS
========================= */

// GOOGLE
window.signInWithGoogle = async function () {
  try {
    await signInWithPopup(auth, googleProvider);
    notify("Success", "Welcome back via Google!");
    redirect("dashboard.html");
  } catch (error) {
    notify("Auth Error", error.message);
  }
};

// FACEBOOK
window.signInWithFacebook = async function () {
    try {
      await signInWithPopup(auth, facebookProvider);
      notify("Success", "Welcome back via Facebook!");
      redirect("dashboard.html");
    } catch (error) {
        if (error.code === 'auth/account-exists-with-different-credential') {
            notify("Account Conflict", "An account already exists with the same email address. Please sign in with Google.");
        } else {
            notify("Auth Error", error.message);
        }
    }
  };

// OUTLOOK
window.signInWithOutlook = async function () {
  try {
    await signInWithPopup(auth, outlookProvider);
    notify("Success", "Welcome back via Outlook!");
    redirect("dashboard.html");
  } catch (error) {
    notify("Auth Error", error.message);
  }
};

// EMAIL SIGN UP
window.signUp = async function () {
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;

  if (!email || !password) {
    notify("Error", "All fields are required.");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await sendEmailVerification(userCredential.user);
    notify("Verify Email", "Check your inbox for a verification link.");
    redirect("verify-email.html");
  } catch (error) {
    notify("Signup Failed", error.message);
  }
};

// EMAIL LOGIN
window.login = async function () {
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await user.reload();

    if (user.emailVerified) {
      notify("Success", "Logging you in...");
      redirect("dashboard.html");
    } else {
      notify("Verify Required", "Please check your email to verify your account.");
    }
  } catch (error) {
    notify("Login Failed", error.message);
  }
};