// ========================================
// 🔍 DEBUG.JS - דיווח דיבאגינג מלא
// ========================================

(function() {
    console.clear();
    console.log("═".repeat(70));
    console.log("🔍 DEBUG REPORT - דוח דיבאגינג מלא");
    console.log("═".repeat(70));
    
    // 📋 מידע הדף
    console.log("\n📋 מידע הדף:");
    console.log("   URL:", window.location.href);
    console.log("   Title:", document.title);
    console.log("   Pathname:", window.location.pathname);
    console.log("   Host:", window.location.host);
    
    // 🔎 בדיקת Elements
    console.log("\n🔎 בדיקת Elements:");
    console.log("   .all_cards:", !!document.querySelector(".all_cards"));
    console.log("   .search-filter-container:", !!document.querySelector(".search-filter-container"));
    console.log("   .cards_section:", !!document.querySelector(".cards_section"));
    console.log("   .patent-container:", !!document.querySelector(".patent-container"));
    
    // 📦 בדיקת Global Variables
    console.log("\n📦 Global Variables (Scripts):");
    console.log("   patents array:", typeof patents !== 'undefined' ? `✅ (${patents.length} מוצרים)` : "❌ Missing");
    console.log("   loadProducts:", typeof loadProducts !== 'undefined' ? "✅" : "❌");
    console.log("   loadProductDetails:", typeof loadProductDetails !== 'undefined' ? "✅" : "❌");
    console.log("   createSearchInterface:", typeof createSearchInterface !== 'undefined' ? "✅" : "❌");
    console.log("   handleSearch:", typeof handleSearch !== 'undefined' ? "✅" : "❌");
    console.log("   displayProducts:", typeof displayProducts !== 'undefined' ? "✅" : "❌");
    console.log("   storage (StorageManager):", typeof storage !== 'undefined' ? "✅" : "❌");
    
    // 🏆 בדיקת Arrow Functions
    console.log("\n⬆️ Arrow Functions Status:");
    const arrowFunctions = [
        "getUrlParameter",
        "loadProducts",
        "loadProductDetails",
        "animateProductCards",
        "animateStepNumbers",
        "addHoverEffects",
        "trackProductView",
        "filterProductsByCategory",
        "getUniqueCategories",
        "searchProducts",
        "createSearchInterface",
        "handleSearch",
        "displayProducts",
        "createAdvancedFilterUI",
        "sortProducts",
        "rateProduct",
        "addToFavorites",
        "removeFromFavorites",
        "isFavorite",
        "getFavorites"
    ];
    
    let arrowCount = 0;
    arrowFunctions.forEach(func => {
        if (typeof window[func] !== 'undefined') {
            console.log(`   ✅ ${func}`);
            arrowCount++;
        } else {
            console.log(`   ❌ ${func}`);
        }
    });
    console.log(`\n   תוצאה: ${arrowCount}/${arrowFunctions.length} arrow functions זמינים`);
    
    // 💾 בדיקת LocalStorage
    console.log("\n💾 LocalStorage Data:");
    const lsKeys = ["favorites", "productViews", "cart", "wishlist", "browseHistory", "productRatings"];
    lsKeys.forEach(key => {
        const value = localStorage.getItem(key);
        console.log(`   ${key}: ${value ? JSON.parse(value).length || "✅" : "ריק"}`);
    });
    
    // 🎯 בדיקת Rendered Elements
    console.log("\n🎯 Rendered Elements:");
    console.log("   Product Cards:", document.querySelectorAll(".product-card").length);
    console.log("   Search Input:", document.querySelector(".search-input") ? "✅" : "❌");
    console.log("   Category Filter:", document.querySelector(".category-filter") ? "✅" : "❌");
    console.log("   Reset Button:", document.querySelector(".reset-button") ? "✅" : "❌");
    console.log("   Advanced Filter Toggle:", document.querySelector(".advanced-filter-toggle") ? "✅" : "❌");
    
    // 📊 בדיקת Patents Data
    console.log("\n📊 Patents Data:");
    if (typeof patents !== 'undefined' && patents.length > 0) {
        console.log(`   סה"כ מוצרים: ${patents.length}`);
        patents.forEach((p, i) => {
            console.log(`   ${i + 1}. ${p.name} (ID: ${p.id}, קטגוריה: ${p.category})`);
        });
        
        // בדיקת קטגוריות
        const categories = [...new Set(patents.map(p => p.category))];
        console.log(`\n   קטגוריות (${categories.length}):`);
        categories.forEach(cat => console.log(`      - ${cat}`));
    }
    
    // ⚡ בדיקת Performance
    console.log("\n⚡ Performance:");
    console.log("   Page Load Time:", performance.timing.loadEventEnd - performance.timing.navigationStart, "ms");
    console.log("   DOM Content Loaded:", performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart, "ms");
    
    // ✅ סיום
    console.log("\n═".repeat(70));
    console.log("✅ דוח דיבאגינג הסתיים בהצלחה!");
    console.log("═".repeat(70));
    
})();
