// ניהול LocalStorage

class StorageManager {
    constructor(prefix = "patenta_") {
        this.prefix = prefix;
        console.log("StorageManager initialized with prefix: " + prefix);
    }

    getKey(key) {
        return this.prefix + key;
    }

    setItem(key, value) {
        try {
            const jsonValue = JSON.stringify(value);
            localStorage.setItem(this.getKey(key), jsonValue);
            console.log("✅ נשמר: " + key);
            return true;
        } catch (error) {
            console.error("❌ שגיאה בשמירה של " + key + ": " + error);
            return false;
        }
    }

    getItem(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(this.getKey(key));
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error("❌ שגיאה בקריאה של " + key + ": " + error);
            return defaultValue;
        }
    }

    removeItem(key) {
        try {
            localStorage.removeItem(this.getKey(key));
            console.log("🗑️ הוסר: " + key);
            return true;
        } catch (error) {
            console.error("❌ שגיאה בהסרה של " + key + ": " + error);
            return false;
        }
    }

    clear() {
        try {
            const keys = Object.keys(localStorage);
            keys.forEach(key => {
                if (key.startsWith(this.prefix)) {
                    localStorage.removeItem(key);
                }
            });
            console.log("🧹 ניקיון כל הנתונים");
            return true;
        } catch (error) {
            console.error("❌ שגיאה בניקוי: " + error);
            return false;
        }
    }

    getAllKeys() {
        const keys = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(this.prefix)) {
                keys.push(key.replace(this.prefix, ""));
            }
        }
        return keys;
    }

    getAllData() {
        const data = {};
        const keys = this.getAllKeys();
        keys.forEach(key => {
            data[key] = this.getItem(key);
        });
        return data;
    }

    getStorageSize() {
        let size = 0;
        for (let key in localStorage) {
            if (key.startsWith(this.prefix)) {
                size += localStorage[key].length + key.length;
            }
        }
        return (size / 1024).toFixed(2) + " KB";
    }

    exportData() {
        const data = this.getAllData();
        return JSON.stringify(data, null, 2);
    }

    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            for (let key in data) {
                this.setItem(key, data[key]);
            }
            console.log("📥 יובא בהצלחה");
            return true;
        } catch (error) {
            console.error("❌ שגיאה ביבוא: " + error);
            return false;
        }
    }
}

const storage = new StorageManager();

function saveUserPreferences(preferences) {
    storage.setItem("userPreferences", preferences);
}

function getUserPreferences() {
    return storage.getItem("userPreferences", {
        theme: "light",
        language: "he",
        notifications: true
    });
}

function addToHistory(productId) {
    let history = storage.getItem("browseHistory", []);

    const historyEntry = {
        productId: productId,
        timestamp: new Date().toISOString()
    };

    history = history.filter(h => h.productId !== productId);
    history.unshift(historyEntry);
    history = history.slice(0, 50);

    storage.setItem("browseHistory", history);
    console.log("הוסף להיסטוריה: מוצר " + productId);
}

function getBrowseHistory() {
    return storage.getItem("browseHistory", []);
}

function clearBrowseHistory() {
    storage.removeItem("browseHistory");
    console.log("היסטוריה נמחקה");
}

function addToWishlist(productId) {
    let wishlist = storage.getItem("wishlist", []);

    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        storage.setItem("wishlist", wishlist);
        return true;
    }
    return false;
}

function removeFromWishlist(productId) {
    let wishlist = storage.getItem("wishlist", []);
    wishlist = wishlist.filter(id => id !== productId);
    storage.setItem("wishlist", wishlist);
}

function getWishlist() {
    return storage.getItem("wishlist", []);
}

function isInWishlist(productId) {
    const wishlist = getWishlist();
    return wishlist.includes(productId);
}

function addToCart(productId, quantity = 1) {
    let cart = storage.getItem("cart", []);

    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            productId: productId,
            quantity: quantity,
            addedAt: new Date().toISOString()
        });
    }

    storage.setItem("cart", cart);
    return cart;
}

function removeFromCart(productId) {
    let cart = storage.getItem("cart", []);
    cart = cart.filter(item => item.productId !== productId);
    storage.setItem("cart", cart);
}

function getCart() {
    return storage.getItem("cart", []);
}

function getCartSize() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

function clearCart() {
    storage.removeItem("cart");
}

function trackProductView(productId) {
    const views = storage.getItem("productViews", {});
    views[productId] = (views[productId] || 0) + 1;
    storage.setItem("productViews", views);
    return views[productId];
}

function getProductViews() {
    return storage.getItem("productViews", {});
}

function showStorageStats() {
    const stats = {
        keys: storage.getAllKeys(),
        size: storage.getStorageSize(),
        data: storage.getAllData()
    };

    console.table(stats);
    return stats;
}

function monitorStorageChanges(callback) {
    window.addEventListener("storage", (event) => {
        if (event.key && event.key.startsWith(storage.prefix)) {
            console.log("🔄 Storage changed:", event.key);
            if (callback) callback(event);
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    console.log("📊 Storage ready");
});

window.StorageManager = StorageManager;
window.storage = storage;

console.log("localStorage.js נטען בהצלחה");
