import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getFirestore, collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-auth.js";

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

let allProducts = [];

async function loadProducts() {
    const q = query(collection(db, "products"), orderBy("timestamp", "desc"));
    const snapshot = await getDocs(q);
    allProducts = snapshot.docs.map(doc => doc.data());
    renderProducts(allProducts);
    renderFeatured();
}

function productCard(item) {
    return `
    <div class="product-card">
        <img src="${item.image || 'https://via.placeholder.com/300'}" class="product-img">
        <span class="tag">${item.category}</span>
        <h3>${item.name}</h3>
        <p class="creator-name">By ${item.creatorName}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>$${item.price}</strong>
            <button onclick="purchaseItem('${item.name}', ${item.price}, '${item.creatorName}')">BUY</button>
        </div>
    </div>`;
}

function renderProducts(list) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";
    list.forEach(p => container.innerHTML += productCard(p));
}

function renderFeatured() {
    const container = document.getElementById("featured-list");
    container.innerHTML = "";
    allProducts.filter(p => p.featured).slice(0,4)
        .forEach(p => container.innerHTML += productCard(p));
}

window.filterProducts = function() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;

    const filtered = allProducts.filter(p =>
        p.name.toLowerCase().includes(search) &&
        (category === "all" || p.category === category)
    );

    renderProducts(filtered);
};

window.logout = function() {
    signOut(auth).then(() => window.location.href = "index.html");
};

window.purchaseItem = function(name, price, creator) {
    alert(`ORDER CONFIRMED\n\n${name}\n$${price}\nCreator: ${creator}`);
};

loadProducts();
