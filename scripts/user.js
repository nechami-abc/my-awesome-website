// ========================================
// 👤 USER.JS - פאנל משתמש אישי
// ========================================

// ⬆️ פונקציה להצגת היסטוריית צפיות
const getUserBrowsingHistory = () => {
    return JSON.parse(localStorage.getItem("browseHistory") || "[]");
};

// ⬆️ פונקציה להצגת המועדפים של המשתמש
const getUserFavorites = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    return patents.filter(p => favorites.includes(p.id));
};

// ⬆️ פונקציה להצגת הערות המשתמש על מוצרים
const getUserRatings = () => {
    return JSON.parse(localStorage.getItem("productRatings") || "{}");
};

// ⬆️ פונקציה להצגת עגלת הקניות
const getUserCart = () => {
    return JSON.parse(localStorage.getItem("cart") || "[]");
};

// ⬆️ פונקציה לתצוגת היסטוריית חיפוש
const getUserSearchHistory = () => {
    return JSON.parse(localStorage.getItem("searchHistory") || "[]");
};

// ⬆️ פונקציה ליצירת User Panel דינמי
const createUserPanel = () => {
    const container = document.querySelector("main") || document.body;
    
    const userPanel = document.createElement("div");
    userPanel.id = "user-panel";
    userPanel.style.cssText = `
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px;
        border-radius: 10px;
        margin: 20px 0;
        font-family: Arial, sans-serif;
    `;
    
    const favorites = getUserFavorites();
    const history = getUserBrowsingHistory();
    const cart = getUserCart();
    const ratings = getUserRatings();
    
    userPanel.innerHTML = `
        <h2 style="text-align: center; margin-bottom: 30px;">👤 פאנל המשתמש שלי</h2>
        
        <!-- טאבים -->
        <div style="display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap;">
            <button onclick="switchUserTab('overview')" class="user-tab-btn" style="padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">📊 סקירה</button>
            <button onclick="switchUserTab('favorites')" class="user-tab-btn" style="padding: 10px 20px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">❤️ מועדפים</button>
            <button onclick="switchUserTab('history')" class="user-tab-btn" style="padding: 10px 20px; background: #FF9800; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">📜 היסטוריה</button>
            <button onclick="switchUserTab('cart')" class="user-tab-btn" style="padding: 10px 20px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">🛒 עגלה</button>
            <button onclick="switchUserTab('ratings')" class="user-tab-btn" style="padding: 10px 20px; background: #9C27B0; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">⭐ הערכות</button>
        </div>
        
        <!-- תכן הטאבים -->
        <div id="user-panel-content">
            <!-- סקירה -->
            <div id="tab-overview" class="user-tab-content" style="display: block; background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>📊 סקירה כללית</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
                    <div style="background: rgba(255,255,255,0.2); padding: 15px; border-radius: 5px; text-align: center;">
                        <h4>${favorites.length}</h4>
                        <p>❤️ מועדפים</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.2); padding: 15px; border-radius: 5px; text-align: center;">
                        <h4>${history.length}</h4>
                        <p>📜 צפיות</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.2); padding: 15px; border-radius: 5px; text-align: center;">
                        <h4>${cart.length}</h4>
                        <p>🛒 בעגלה</p>
                    </div>
                    <div style="background: rgba(255,255,255,0.2); padding: 15px; border-radius: 5px; text-align: center;">
                        <h4>${Object.keys(ratings).length}</h4>
                        <p>⭐ דורגתי</p>
                    </div>
                </div>
            </div>
            
            <!-- מועדפים -->
            <div id="tab-favorites" class="user-tab-content" style="display: none; background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>❤️ המוצרים המועדפים שלי</h3>
                <div id="favorites-list" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px;">
                ${favorites.length === 0 ? '<p>אין מועדפים עדיין</p>' : ''}
                </div>
            </div>
            
            <!-- היסטוריה -->
            <div id="tab-history" class="user-tab-content" style="display: none; background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>📜 היסטוריית הצפיות שלי</h3>
                <div id="history-list">
                ${history.length === 0 ? '<p>אין היסטוריה עדיין</p>' : ''}
                </div>
            </div>
            
            <!-- עגלה -->
            <div id="tab-cart" class="user-tab-content" style="display: none; background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>🛒 עגלת הקניות שלי</h3>
                <div id="cart-list">
                ${cart.length === 0 ? '<p>העגלה ריקה</p>' : ''}
                </div>
            </div>
            
            <!-- הערכות -->
            <div id="tab-ratings" class="user-tab-content" style="display: none; background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>⭐ המוצרים שדורגתי</h3>
                <div id="ratings-list">
                ${Object.keys(ratings).length === 0 ? '<p>לא דורגתי מוצרים עדיין</p>' : ''}
                </div>
            </div>
        </div>
        
        <!-- כפתורים -->
        <div style="margin-top: 20px; display: flex; gap: 10px;">
            <button onclick="userExportData()" style="padding: 10px 20px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">📥 ייצא את הנתונים שלי</button>
            <button onclick="userClearData()" style="padding: 10px 20px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">🗑️ נקה הכל</button>
        </div>
    `;
    
    container.insertBefore(userPanel, container.firstChild);
    renderUserTabs();
    console.log("✅ User Panel נטען");
};

// ⬆️ פונקציה להחלפת טאבים
const switchUserTab = (tabName) => {
    const tabs = document.querySelectorAll(".user-tab-content");
    tabs.forEach(tab => tab.style.display = "none");
    
    const activeTab = document.getElementById(`tab-${tabName}`);
    if (activeTab) {
        activeTab.style.display = "block";
    }
};

// ⬆️ פונקציה להצגת תוכן הטאבים
const renderUserTabs = () => {
    const favorites = getUserFavorites();
    const history = getUserBrowsingHistory();
    const cart = getUserCart();
    const ratings = getUserRatings();
    
    // render favorites
    const favoritesList = document.getElementById("favorites-list");
    if (favoritesList) {
        favoritesList.innerHTML = favorites.map(product => `
            <div style="background: rgba(255,255,255,0.2); padding: 15px; border-radius: 8px; text-align: center;">
                <h4>${product.name}</h4>
                <p>${product.category}</p>
                <button onclick="removeFromFavorites(${product.id}); location.reload();" style="padding: 5px 10px; background: #f44336; color: white; border: none; border-radius: 3px; cursor: pointer;">הסר</button>
            </div>
        `).join('');
    }
    
    // render history
    const historyList = document.getElementById("history-list");
    if (historyList) {
        historyList.innerHTML = history.slice(0, 10).map(entry => {
            const product = patents.find(p => p.id === entry.productId);
            return `
                <div style="background: rgba(255,255,255,0.2); padding: 10px; border-radius: 5px; margin: 10px 0;">
                    <p><strong>${product?.name || 'מוצר לא ידוע'}</strong> - ${new Date(entry.timestamp).toLocaleString('he-IL')}</p>
                </div>
            `;
        }).join('');
    }
    
    // render cart
    const cartList = document.getElementById("cart-list");
    if (cartList) {
        cartList.innerHTML = cart.map(item => {
            const product = patents.find(p => p.id === item.productId);
            return `
                <div style="background: rgba(255,255,255,0.2); padding: 10px; border-radius: 5px; margin: 10px 0;">
                    <p><strong>${product?.name || 'מוצר לא ידוע'}</strong> - כמות: ${item.quantity}</p>
                </div>
            `;
        }).join('');
    }
    
    // render ratings
    const ratingsList = document.getElementById("ratings-list");
    if (ratingsList) {
        ratingsList.innerHTML = Object.entries(ratings).map(([productId, rating]) => {
            const product = patents.find(p => p.id === parseInt(productId));
            return `
                <div style="background: rgba(255,255,255,0.2); padding: 10px; border-radius: 5px; margin: 10px 0;">
                    <p><strong>${product?.name || 'מוצר לא ידוע'}</strong> - דירוג: ${'⭐'.repeat(rating)}</p>
                </div>
            `;
        }).join('');
    }
};

// ⬆️ פונקציות עזר ל-User Panel
const userExportData = () => {
    const userData = {
        favorites: getUserFavorites(),
        history: getUserBrowsingHistory(),
        cart: getUserCart(),
        ratings: getUserRatings()
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    console.log("📥 ייצוא הנתונים:", userData);
    alert("✅ הנתונים שלך יוצאו ל-Console");
};

const userClearData = () => {
    if (confirm("❌ בטוח שתרצה למחוק את כל הנתונים שלך? פעולה זו לא הפיכה!")) {
        localStorage.removeItem("favorites");
        localStorage.removeItem("browseHistory");
        localStorage.removeItem("cart");
        localStorage.removeItem("productRatings");
        alert("✅ הנתונים נמחקו");
        location.reload();
    }
};

// 🎯 אתחול User Panel בעמיסת דף
document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("user")) {
        createUserPanel();
    }
});

console.log("✅ user.js טוען בהצלחה");
