import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAMPtSVC3ClwyICJ4JpExGbw4dtBfNEnJg",
  authDomain: "nsk-register.firebaseapp.com",
  projectId: "nsk-register",
  storageBucket: "nsk-register.firebasestorage.app",
  messagingSenderId: "990675719746",
  appId: "1:990675719746:web:f15ba2825e76956f3bffdb"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

window.uploadProduct = async function() {
    const user = auth.currentUser;
    if (!user) return alert("Login first");

    const product = {
        name: p-name.value,
        image: p-image.value,
        category: p-category.value,
        price: Number(p-price.value),
        creatorName: user.email,
        creatorUid: user.uid,
        siteCommission: p-price.value * 0.1,
        creatorEarnings: p-price.value * 0.9,
        featured: Math.random() > 0.7,
        timestamp: Date.now()
    };

    await addDoc(collection(db, "products"), product);
    alert("Product listed!");
    location.href = "dashboard.html";
};
