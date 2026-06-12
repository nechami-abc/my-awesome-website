// ========================================
// 🛠️ UTILS.JS - פונקציות עזר כלליות
// ========================================

const getUrlParameter = (param) => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
};

const filterProductsByCategory = (category, products = patents) => {
    if (!category || category === "all") {
        return products;
    }

    return products.filter(product => product.category === category);
};

const getUniqueCategories = (products = patents) => {
    const categories = products.map(product => product.category);
    return [...new Set(categories)];
};

const searchProducts = (query, products = patents) => {
    const lowerQuery = (query || "").toLowerCase();

    return products.filter(product =>
        product.name.toLowerCase().includes(lowerQuery) ||
        product.description.toLowerCase().includes(lowerQuery) ||
        product.category.toLowerCase().includes(lowerQuery)
    );
};

const getProductById = (productId) => {
    return patents.find(product => product.id === Number(productId));
};

const resolveAssetPath = (assetPath) => {
    if (!assetPath) {
        return assetPath;
    }

    const isInsideHtmlFolder = window.location.pathname.includes("/html/") || window.location.pathname.includes("\\html\\");
    return isInsideHtmlFolder ? `../${assetPath}` : assetPath;
};

const getProductPageUrl = (productId) => {
    const isInsideHtmlFolder = window.location.pathname.includes("/html/") || window.location.pathname.includes("\\html\\");
    return isInsideHtmlFolder ? `des_proudct.html?id=${productId}` : `html/des_proudct.html?id=${productId}`;
};

const sortProducts = (products, sortBy) => {
    const sorted = [...products];

    switch (sortBy) {
        case "name":
            sorted.sort((a, b) => a.name.localeCompare(b.name, "he"));
            break;
        case "category":
            sorted.sort((a, b) => a.category.localeCompare(b.category, "he"));
            break;
        case "views":
            const views = storage?.getItem("productViews", {}) || {};
            sorted.sort((a, b) => (views[b.id] || 0) - (views[a.id] || 0));
            break;
        default:
            break;
    }

    return sorted;
};
// ========================================================
// 🔐 ניהול כפתור התחברות/יציאה אוטומטי לכל האתר
// ========================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. מוצא את תפריט הניווט (ה-Header) שקיים בדף באופן אוטומטי
    const nav = document.querySelector(".nav");
    if (!nav) return; // אם אין תפריט ניווט בדף הנוכחי, נעצור

    // 2. בדיקה חכמה: האם הדף הנוכחי נמצא בתוך תיקיית html או בחוץ?
    const isInsideHtml = window.location.pathname.includes("/html/");
    const loginPath = isInsideHtml ? "login.html" : "html/login.html";
    const homePath = isInsideHtml ? "../index.html" : "index.html";

    // 3. בדיקה האם יש משתמש מחובר ב-LocalStorage
    const userRole = localStorage.getItem("userRole");
    const displayName = localStorage.getItem("userDisplayName");

    // 4. יצירת קישור חדש מאפס (בלי לגעת ב-HTML)
    const authLink = document.createElement("a");

    if (userRole) {
        // --- אם המשתמש מחובר: נהפוך את הכפתור ל"יציאה" ---
        authLink.href = "#";
        authLink.textContent = `יציאה`;
        
        // הגדרת מה קורה בלחיצה על יציאה
        authLink.addEventListener("click", (e) => {
            e.preventDefault();
            localStorage.removeItem("userRole");
            localStorage.removeItem("userDisplayName");
            alert("התנתקת בהצלחה. מועבר לדף הבית... 👋");
            window.location.href = homePath; // חזרה לדף הבית
        });
    } else {
        // --- אם המשתמש אורח: נהפוך את הכפתור ל"התחברות" ---
        authLink.href = loginPath;
        authLink.textContent = "התחברות";
    }

    // 5. הזרקת הכפתור אוטומטית לסוף תפריט הניווט
    nav.appendChild(authLink);
});
const rateProduct = (productId, rating) => {
    if (rating < 1 || rating > 5) {
        console.error("דירוג חייב להיות בין 1 ל-5");
        return false;
    }

    const ratings = JSON.parse(localStorage.getItem("productRatings") || "{}");
    ratings[productId] = rating;
    localStorage.setItem("productRatings", JSON.stringify(ratings));

    console.log("⭐ מוצר " + productId + " דורג ב-" + rating + " כוכבים");
    return true;
};

const getAverageRating = (productId) => {
    const ratings = JSON.parse(localStorage.getItem("productRatings") || "{}");
    return ratings[productId] || 0;
};

const addToFavorites = (productId) => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

    if (!favorites.includes(productId)) {
        favorites.push(productId);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        console.log("❤️ מוצר " + productId + " הוסף למועדפים");
        return true;
    }

    return false;
};

const removeFromFavorites = (productId) => {
    let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    favorites = favorites.filter(id => id !== productId);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    console.log("💔 מוצר " + productId + " הוסר מהמועדפים");
};

const isFavorite = (productId) => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    return favorites.includes(productId);
};

const getFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    return patents.filter(product => favorites.includes(product.id));
};

const animateColorChange = (element, fromColor, toColor, duration) => {
    const startTime = Date.now();

    const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        element.style.color = `rgba(${Math.round(progress * 100)}, ${Math.round(progress * 100)}, ${Math.round(progress * 100)})`;

        if (progress < 1) {
            requestAnimationFrame(animate);
        }
    };

    animate();
};

const debugLog = (message, data = null) => {
    const timestamp = new Date().toLocaleTimeString("he-IL");
    console.log(`[${timestamp}] 🔍 ${message}`, data || "");
};

const checkInternetConnection = () => {
    if (navigator.onLine) {
        console.log("✅ מחובר לאינטרנט");
        return true;
    }

    console.warn("❌ אין חיבור לאינטרנט");
    return false;
};

const delay = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

const showTemporaryMessage = (message, duration = 3000) => {
    const messageDiv = document.createElement("div");
    messageDiv.className = "temporary-message";
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        font-family: Arial, sans-serif;
        font-size: 14px;
    `;

    document.body.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.style.animation = "slideOutRight 0.3s ease";
        setTimeout(() => messageDiv.remove(), 300);
    }, duration);
};

window.addEventListener("online", () => {
    console.log("✅ חזור מחיבור לאינטרנט");
    showTemporaryMessage("✅ חזור מחיבור לאינטרנט!");
});

window.addEventListener("offline", () => {
    console.warn("❌ נקטע חיבור לאינטרנט");
    showTemporaryMessage("❌ אין חיבור לאינטרנט", 5000);
});

console.log("✅ utils.js טוען בהצלחה");
