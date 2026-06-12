// ========================================
// 👨‍💼 ADMIN.JS - ניהול מנהלים של המוצרים
// ========================================

// ⬆️ פונקציה להוסיף מוצר חדש
const addNewProduct = (productData) => {
    const newProduct = {
        id: Math.max(...patents.map(p => p.id), 0) + 1,
        name: productData.name,
        category: productData.category,
        image: productData.image,
        tagline: productData.tagline,
        description: productData.description,
        features: productData.features || [],
        video: productData.video || "../vidio/Video_2025-12-17_182752.mp4"
    };
    
    patents.push(newProduct);
    localStorage.setItem("patenDataBackup", JSON.stringify(patents));
    console.log(`✅ מוצר חדש הוסף: ${newProduct.name} (ID: ${newProduct.id})`);
    return newProduct;
};

// ⬆️ פונקציה לעדכן מוצר קיים
const updateProduct = (productId, updatedData) => {
    const productIndex = patents.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
        console.error(`❌ מוצר ${productId} לא נמצא`);
        return false;
    }
    
    patents[productIndex] = { ...patents[productIndex], ...updatedData };
    localStorage.setItem("patenDataBackup", JSON.stringify(patents));
    console.log(`✅ מוצר ${productId} עודכן בהצלחה`);
    return true;
};

// ⬆️ פונקציה למחוק מוצר
const deleteProduct = (productId) => {
    const productIndex = patents.findIndex(p => p.id === productId);
    
    if (productIndex === -1) {
        console.error(`❌ מוצר ${productId} לא נמצא`);
        return false;
    }
    
    const deletedProduct = patents.splice(productIndex, 1);
    localStorage.setItem("patenDataBackup", JSON.stringify(patents));
    console.log(`🗑️ מוצר ${deletedProduct[0].name} נמחק בהצלחה`);
    return true;
};

// ⬆️ פונקציה לקבלת גיבוי של הנתונים
const backupPatents = () => {
    const backup = JSON.stringify(patents);
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    localStorage.setItem(`backup_${timestamp}`, backup);
    console.log(`💾 גיבוי שנוצר: backup_${timestamp}`);
    return backup;
};

// ⬆️ פונקציה להחזרה מגיבוי
const restoreFromBackup = (backupKey) => {
    const backup = localStorage.getItem(backupKey);
    
    if (!backup) {
        console.error(`❌ גיבוי ${backupKey} לא נמצא`);
        return false;
    }
    
    try {
        const restoredData = JSON.parse(backup);
        patents = restoredData;
        localStorage.setItem("patenDataBackup", backup);
        console.log(`✅ נשחזרנו מ-${backupKey}`);
        return true;
    } catch (error) {
        console.error("❌ שגיאה בשחזור: " + error);
        return false;
    }
};

// ⬆️ פונקציה להצגת ממשק Admin
const createAdminPanel = () => {
    const container = document.querySelector("main") || document.body;
    
    const adminPanel = document.createElement("div");
    adminPanel.id = "admin-panel";
    adminPanel.style.cssText = `
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 30px;
        border-radius: 10px;
        margin: 20px 0;
        font-family: Arial, sans-serif;
    `;
    
    adminPanel.innerHTML = `
        <h2 style="text-align: center; margin-bottom: 30px;">👨‍💼 פאנל ניהול מנהלים</h2>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 30px;">
            <!-- הוסף מוצר -->
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>➕ הוסף מוצר חדש</h3>
                <input type="text" placeholder="שם המוצר" id="product-name" style="width: 100%; padding: 10px; margin: 5px 0; border: none; border-radius: 5px;">
                <input type="text" placeholder="קטגוריה" id="product-category" style="width: 100%; padding: 10px; margin: 5px 0; border: none; border-radius: 5px;">
                <input type="text" placeholder="תיאור" id="product-description" style="width: 100%; padding: 10px; margin: 5px 0; border: none; border-radius: 5px; height: 60px;">
                <button onclick="adminAddProduct()" style="width: 100%; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">הוסף</button>
            </div>
            
            <!-- גיבוי -->
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>💾 גיבוי וחזרה</h3>
                <button onclick="adminBackup()" style="width: 100%; padding: 10px; background: #2196F3; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 5px 0; font-weight: bold;">יצור גיבוי</button>
                <button onclick="showBackupList()" style="width: 100%; padding: 10px; background: #FF9800; color: white; border: none; border-radius: 5px; cursor: pointer; margin: 5px 0; font-weight: bold;">רשימת גיבויים</button>
            </div>
            
            <!-- סטטיסטיקות -->
            <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px;">
                <h3>📊 סטטיסטיקות</h3>
                <p>סה"כ מוצרים: <strong>${patents.length}</strong></p>
                <p>קטגוריות: <strong>${getUniqueCategories().length}</strong></p>
                <button onclick="showAdminStats()" style="width: 100%; padding: 10px; background: #9C27B0; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold;">צפה בסטטיסטיקות</button>
            </div>
        </div>
        
        <!-- טבלת מוצרים -->
        <div style="background: rgba(255,255,255,0.1); padding: 20px; border-radius: 8px; overflow-x: auto;">
            <h3>📋 רשימת מוצרים</h3>
            <table style="width: 100%; border-collapse: collapse; color: white;">
                <thead>
                    <tr style="border-bottom: 2px solid white;">
                        <th style="padding: 10px; text-align: right;">ID</th>
                        <th style="padding: 10px; text-align: right;">שם</th>
                        <th style="padding: 10px; text-align: right;">קטגוריה</th>
                        <th style="padding: 10px; text-align: right;">פעולות</th>
                    </tr>
                </thead>
                <tbody id="admin-products-table">
                </tbody>
            </table>
        </div>
    `;
    
    container.insertBefore(adminPanel, container.firstChild);
    renderAdminTable();
    console.log("✅ Admin Panel נטען");
};

// ⬆️ פונקציה להצגת טבלת המוצרים ב-Admin
const renderAdminTable = () => {
    const tbody = document.getElementById("admin-products-table");
    if (!tbody) return;
    
    tbody.innerHTML = "";
    patents.forEach(product => {
        const row = tbody.insertRow();
        row.style.borderBottom = "1px solid rgba(255,255,255,0.2)";
        row.innerHTML = `
            <td style="padding: 10px;">${product.id}</td>
            <td style="padding: 10px;">${product.name}</td>
            <td style="padding: 10px;">${product.category}</td>
            <td style="padding: 10px;">
                <button onclick="editProduct(${product.id})" style="padding: 5px 10px; background: #2196F3; color: white; border: none; border-radius: 3px; cursor: pointer; margin: 2px;">✏️ עריכה</button>
                <button onclick="deleteProductAdmin(${product.id})" style="padding: 5px 10px; background: #f44336; color: white; border: none; border-radius: 3px; cursor: pointer; margin: 2px;">🗑️ מחיקה</button>
            </td>
        `;
    });
};

// ⬆️ פונקציות עזר ל-Admin Panel
const adminAddProduct = () => {
    const name = document.getElementById("product-name")?.value;
    const category = document.getElementById("product-category")?.value;
    const description = document.getElementById("product-description")?.value;
    
    if (!name || !category) {
        alert("❌ אנא מלא שם וקטגוריה");
        return;
    }
    
    addNewProduct({
        name: name,
        category: category,
        description: description,
        image: "../img/default.png",
        tagline: `- ${name}`,
        features: []
    });
    
    renderAdminTable();
    alert(`✅ ${name} הוסף בהצלחה!`);
};

const deleteProductAdmin = (productId) => {
    if (confirm("בטוח למחוק מוצר זה?")) {
        deleteProduct(productId);
        renderAdminTable();
    }
};

const adminBackup = () => {
    backupPatents();
    alert("✅ גיבוי נוצר בהצלחה!");
};

const showBackupList = () => {
    const backups = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith("backup_")) {
            backups.push(key);
        }
    }
    console.log("📋 רשימת גיבויים:", backups);
    alert("גיבויים: " + backups.join(", "));
};

const showAdminStats = () => {
    const stats = {
        totalProducts: patents.length,
        categories: getUniqueCategories().length,
        topViewed: getTopViewedProducts(3)
    };
    console.table(stats);
    alert(`סה"כ מוצרים: ${stats.totalProducts}\nקטגוריות: ${stats.categories}`);
};

const editProduct = (productId) => {
    alert("🔧 עריכה עדיין לא מיומנת. עתיד: מודל עריכה");
};

const getTopViewedProducts = (limit = 5) => {
    const views = JSON.parse(localStorage.getItem("productViews") || "{}");
    return Object.entries(views)
        .sort((a, b) => b[1] - a[1])
        .slice(0, limit)
        .map(([productId, count]) => ({
            product: patents.find(p => p.id === parseInt(productId))?.name,
            views: count
        }));
};

// 🎯 אתחול Admin Panel בעמיסת דף
document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("admin")) {
        createAdminPanel();
    }
});

console.log("✅ admin.js טוען בהצלחה");
