# 📚 תיעוד קבצי JavaScript בפרוייקט

## 🗂️ מבנה הקבצים

```
scripts/
├── data.js          # נתונים ופונקציות ראשיות
├── utils.js         # פונקציות עזר כלליות
├── form.js          # טיפול בטופס הצטרפות
├── search.js        # חיפוש וסינון מוצרים
└── localStorage.js  # ניהול LocalStorage
```

---

## 📄 תיאור כל קובץ

### 🔧 **data.js** - הליבה של הפרוייקט
- **טעינת נתונים:** `loadProducts()` - טוענת קארטים למוצרים
- **פרטי מוצר דינמי:** `loadProductDetails()` - מציגה פרטים לפי ID
- **אנימציות:** `animateProductCards()`, `animateStepNumbers()`, `addHoverEffects()`
- **קבצי JSON:** מערך `patents` עם כל המוצרים

**שימוש:**
```javascript
// טעינת כל המוצרים בעמוד Proudct.html
loadProducts();

// טעינת מוצר ספציפי לפי ID ב-URL
loadProductDetails();
```

---

### 🛠️ **utils.js** - פונקציות עזר
**פונקציות URL:**
- `getUrlParameter(param)` - קבלת פרמטר מה-URL
- `updateUrlParameter(param, value)` - עדכון URL

**פונקציות מוצרים:**
- `filterProductsByCategory(category)` - סינון לפי קטגוריה
- `getUniqueCategories()` - קבלת כל הקטגוריות
- `searchProducts(query)` - חיפוש בשם ותיאור
- `sortProducts(array, sortBy)` - מיון מוצרים

**מועדפים:**
- `addToFavorites(productId)` - הוספה למועדפים
- `removeFromFavorites(productId)` - הסרה מהמועדפים
- `isFavorite(productId)` - בדיקה אם במועדפים
- `getFavorites()` - קבלת כל המועדפים

**דירוגים:**
- `rateProduct(productId, rating)` - דירוג מוצר
- `getAverageRating(productId)` - קבלת דירוג ממוצע

**אנימציות:**
- `animateColorChange(element, fromColor, toColor, duration)` - שינוי צבע הדרגתי
- `showTemporaryMessage(message, duration)` - הצגת הודעה זמנית

**עזרים נוספים:**
- `debugLog(message, data)` - הדפסה עם timestamp
- `checkInternetConnection()` - בדיקת חיבור אינטרנט
- `delay(ms)` - עיכוב Promise-based

**שימוש:**
```javascript
// חיפוש מוצרים
const results = searchProducts("מגב");

// הוספה למועדפים
addToFavorites(1);

// בדיקה אם במועדפים
if (isFavorite(1)) {
    console.log("זה מוצר מועדף!");
}
```

---

### 📝 **form.js** - טיפול בטופס
**וולידציה:**
- `validateFormField(field)` - בדיקה של שדה בודד
- `showFieldError(field, message)` - הצגת שגיאה
- `clearFieldError(field)` - הסרת שגיאה

**טיפול בהגשה:**
- `handleFormSubmit(form)` - עיבוד הגשת הטופס
- `attachFormValidation()` - התאמת validation listeners
- `showSuccessMessage(form)` - הצגת הודעת הצלחה
- `saveFormData(data)` - שמירה ב-localStorage

**שימוש:**
```javascript
// Validation אוטומטי על כל דפי הטופס
// מתחיל אוטומטית כשהדף נטען
```

---

### 🔍 **search.js** - חיפוש וסינון
**ממשקים:**
- `createSearchInterface()` - יצירת שדה חיפוש וסינון
- `createAdvancedFilterUI()` - ממשק סינון מתקדם
- `displayProducts(productsToDisplay)` - הצגת מוצרים

**טיפול בחיפוש:**
- `handleSearch(searchQuery, category)` - עיבוד חיפוש וסינון
- `sortProducts(products, sortBy)` - מיון המוצרים

**שימוש:**
```javascript
// נטוען אוטומטי בעמוד Proudct.html
// יוצר ממשק חיפוש דינמי
```

---

### 💾 **localStorage.js** - ניהול אחסון מקומי
**מחלקה StorageManager:**
```javascript
const storage = new StorageManager("patenta_");

storage.setItem("key", value);         // שמירה
storage.getItem("key", default);       // קריאה
storage.removeItem("key");             // הסרה
storage.clear();                       // ניקוי הכל
storage.getAllData();                  // קבלת הכל
storage.getStorageSize();              // גודל הנתונים
```

**מועדפים:**
- `addToWishlist(productId)` - הוספה ל-wishlist
- `removeFromWishlist(productId)` - הסרה מ-wishlist
- `getWishlist()` - קבלת ה-wishlist
- `isInWishlist(productId)` - בדיקה

**עגלה:**
- `addToCart(productId, quantity)` - הוספה לעגלה
- `removeFromCart(productId)` - הסרה מהעגלה
- `getCart()` - קבלת העגלה
- `getCartSize()` - גודל העגלה

**היסטוריה:**
- `addToHistory(productId)` - הוספה להיסטוריה
- `getBrowseHistory()` - קבלת ההיסטוריה
- `clearBrowseHistory()` - ניקוי היסטוריה

**העדפות:**
- `saveUserPreferences(preferences)` - שמירת העדפות
- `getUserPreferences()` - קבלת העדפות

---

## 🚀 דוגמאות שימוש

### דוגמה 1: חיפוש וסינון מוצרים
```javascript
// חיפוש מוצרים
const results = searchProducts("מגב");

// סינון לפי קטגוריה
const cleaningProducts = filterProductsByCategory("ניקיון");

// מיון לפי שם
const sorted = sortProducts(patents, "name");
```

### דוגמה 2: עבודה עם מועדפים
```javascript
// הוספה למועדפים
addToFavorites(1);

// בדיקה
if (isFavorite(1)) {
    console.log("זה מוצר מועדף!");
}

// קבלת כל המועדפים
const favorites = getFavorites();
```

### דוגמה 3: עבודה עם localStorage
```javascript
// שמירה
storage.setItem("userPrefs", {
    theme: "dark",
    language: "he"
});

// קריאה
const prefs = storage.getItem("userPrefs");

// ייצוא
const json = storage.exportData();
console.log(json);
```

### דוגמה 4: טיפול בטופס
```javascript
// הוולידציה מתחילה אוטומטית
// שדות יולידו כשיוצאים מהם (blur event)
// כשמגישים הטופס, כל הנתונים נשמרים ב-localStorage
```

---

## 📊 דיאגרמת זרימה

```
מעלה הדף
    ↓
data.js (נטוען ראשון)
    ↓
utils.js, localStorage.js (נטוענים בכל הדפים)
    ↓
עמוד ספציפי:
    - search.js בעמוד Proudct.html
    - form.js בעמוד form.html
    ↓
אתחול פונקציות בDOMContentLoaded
    ↓
אנימציות ויעילות
```

---

## 🔗 תקשורת בין קבצים

```
data.js
├── משתמש ב-utils.js (getUrlParameter)
└── משתמש ב-localStorage.js (לשמירת views)

search.js
├── משתמש ב-data.js (patents array)
├── משתמש ב-utils.js (filterProductsByCategory, searchProducts)
└── משתמש ב-localStorage.js (trackProductView)

form.js
├── משתמש ב-utils.js (delay, debugLog)
└── משתמש ב-localStorage.js (saveFormData)
```

---

## 🐛 Debug ופיתוח

כל קובץ כולל `console.log()` בנקודות חשובות:

```javascript
// פתח את DevTools (F12) ובחר Console כדי לראות:
// ✅ עומסים של קבצים
// ⚠️ אזהרות וטעויות
// 📊 סטטיסטיקות
```

---

## 📈 הגדלת הפרוייקט

כדי להוסיף פיצ'רים חדשים:

1. **אם זה פונקציה כללית** → הוסף ל-`utils.js`
2. **אם זה לטופס** → הוסף ל-`form.js`
3. **אם זה לחיפוש** → הוסף ל-`search.js`
4. **אם זה לנתונים** → הוסף ל-`data.js`
5. **אם זה ל-localStorage** → הוסף ל-`localStorage.js`

---

**עדכון אחרון:** June 2026
**מפתח:** Nechami Shpigler
