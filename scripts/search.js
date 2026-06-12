// ========================================
// 🔍 SEARCH.JS - חיפוש וסינון מוצרים
// ========================================

const createSearchInterface = () => {
    const container = document.querySelector(".cards_section");

    if (!container) {
        console.log("cards_section לא נמצא");
        return;
    }

    if (container.querySelector(".search-filter-container")) {
        return;
    }

    const searchDiv = document.createElement("div");
    searchDiv.className = "search-filter-container";
    searchDiv.style.cssText = `
        margin: 20px 0;
        padding: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 8px;
        display: flex;
        gap: 15px;
        flex-wrap: wrap;
        align-items: center;
        box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
    `;

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.placeholder = "🔎 חפש מוצרים...";
    searchInput.className = "search-input";
    searchInput.style.cssText = `
        flex: 1;
        min-width: 200px;
        padding: 12px;
        border: none;
        border-radius: 5px;
        font-size: 14px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    `;

    const categoryFilter = document.createElement("select");
    categoryFilter.className = "category-filter";
    categoryFilter.style.cssText = `
        padding: 12px;
        border: none;
        border-radius: 5px;
        font-size: 14px;
        box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        cursor: pointer;
        background: white;
    `;

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "📋 כל הקטגוריות";
    categoryFilter.appendChild(allOption);

    getUniqueCategories().forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });

    const resetButton = document.createElement("button");
    resetButton.textContent = "🔄 איפוס";
    resetButton.className = "reset-button";
    resetButton.style.cssText = `
        padding: 12px 20px;
        background: #ff6b6b;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 14px;
        font-weight: bold;
        transition: all 0.3s ease;
    `;

    resetButton.addEventListener("click", () => {
        searchInput.value = "";
        categoryFilter.value = "all";
        displayProducts(patents);
    });

    searchDiv.appendChild(searchInput);
    searchDiv.appendChild(categoryFilter);
    searchDiv.appendChild(resetButton);

    const cardsContainer = container.querySelector(".all_cards");
    if (cardsContainer) {
        container.insertBefore(searchDiv, cardsContainer);
    } else {
        container.appendChild(searchDiv);
    }

    searchInput.addEventListener("input", (e) => {
        handleSearch(e.target.value, categoryFilter.value);
    });

    categoryFilter.addEventListener("change", (e) => {
        handleSearch(searchInput.value, e.target.value);
    });
};

const handleSearch = (searchQuery, category) => {
    let filteredProducts = filterProductsByCategory(category);

    if (searchQuery.trim()) {
        filteredProducts = searchProducts(searchQuery, filteredProducts);
    }

    displayProducts(filteredProducts);
};

const displayProducts = (productsToDisplay) => {
    const cardsContainer = document.querySelector(".all_cards");

    if (!cardsContainer) {
        return;
    }

    cardsContainer.innerHTML = "";

    if (productsToDisplay.length === 0) {
        const noResults = document.createElement("div");
        noResults.style.cssText = `
            grid-column: 1 / -1;
            text-align: center;
            padding: 40px;
            color: #999;
            font-size: 18px;
        `;
        noResults.textContent = "❌ לא נמצאו תוצאות";
        cardsContainer.appendChild(noResults);
        return;
    }

    productsToDisplay.forEach((product, index) => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.style.opacity = "0";

        const icon = document.createElement("div");
        icon.className = "icon";
        icon.textContent = product.name;

        const imgLink = document.createElement("a");
        imgLink.href = getProductPageUrl(product.id);

        const image = document.createElement("img");
        image.src = resolveAssetPath(product.image);
        image.alt = product.name;

        const textLink = document.createElement("a");
        textLink.href = getProductPageUrl(product.id);

        const about = document.createElement("div");
        about.className = "about_proudct";
        about.textContent = "עוד עלי";

        imgLink.appendChild(image);
        textLink.appendChild(about);

        card.appendChild(icon);
        card.appendChild(imgLink);
        card.appendChild(textLink);
        cardsContainer.appendChild(card);

        setTimeout(() => {
            card.style.transition = "opacity 0.5s ease";
            card.style.opacity = "1";
        }, index * 50);
    });
};

const createAdvancedFilterUI = () => {
    const container = document.querySelector(".cards_section");

    if (!container || container.querySelector(".advanced-filter")) {
        return;
    }

    const toggleButton = document.createElement("button");
    toggleButton.textContent = "⚙️ אפשרויות מתקדמות";
    toggleButton.className = "advanced-filter-toggle";
    toggleButton.style.cssText = `
        margin: 10px 0;
        padding: 10px 20px;
        background: #42a5f5;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 14px;
        font-weight: bold;
        transition: all 0.3s ease;
    `;

    const advancedFilter = document.createElement("div");
    advancedFilter.className = "advanced-filter";
    advancedFilter.style.cssText = `
        display: none;
        background: #f9f9f9;
        padding: 20px;
        border-radius: 8px;
        margin: 15px 0;
        border: 1px solid #ddd;
    `;

    const sortLabel = document.createElement("label");
    sortLabel.textContent = "📊 מיון: ";
    sortLabel.style.marginRight = "10px";
    sortLabel.style.fontWeight = "bold";

    const sortSelect = document.createElement("select");
    sortSelect.style.cssText = "padding: 8px; margin-right: 20px; border: 1px solid #ddd; border-radius: 4px; cursor: pointer;";
    sortSelect.innerHTML = `
        <option value="name">שם (א-ז)</option>
        <option value="category">קטגוריה</option>
        <option value="views">הנצפים ביותר</option>
    `;

    sortSelect.addEventListener("change", (e) => {
        const sorted = sortProducts(patents, e.target.value);
        displayProducts(sorted);
    });

    advancedFilter.appendChild(sortLabel);
    advancedFilter.appendChild(sortSelect);

    toggleButton.addEventListener("click", () => {
        const isHidden = advancedFilter.style.display === "none";
        advancedFilter.style.display = isHidden ? "block" : "none";
        toggleButton.textContent = isHidden ? "⬆️ סגור אפשרויות" : "⬇️ אפשרויות מתקדמות";
    });

    const searchContainer = container.querySelector(".search-filter-container");
    if (searchContainer) {
        searchContainer.after(advancedFilter);
        advancedFilter.before(toggleButton);
    }
};

const animateStepNumbers = () => {
    const stepNumbers = document.querySelectorAll(".step-number");

    stepNumbers.forEach(step => {
        let counter = 0;
        const target = parseInt(step.textContent, 10);

        const interval = setInterval(() => {
            if (counter < target) {
                counter++;
                step.textContent = counter;
            } else {
                clearInterval(interval);
            }
        }, 300);
    });
};

const loadProducts = () => {
    const cardsContainer = document.querySelector(".all_cards");
    if (!cardsContainer) {
        return;
    }

    createSearchInterface();
    createAdvancedFilterUI();
    displayProducts(patents);
};

const loadProductDetails = () => {
    const requestedId = parseInt(getUrlParameter("id"), 10);
    const productId = requestedId || 2;
    const product = getProductById(productId) || patents[1];

    if (!product) {
        return;
    }

    trackProductView(product.id);

    document.title = `${product.name} | Patenta`;

    const patentLabel = document.querySelector(".patent");
    if (patentLabel) {
        patentLabel.textContent = `פטנט רשום - ${product.category}`;
    }

    const mainTitle = document.querySelector("main h1, .product-info h1, .product-title");
    if (mainTitle) {
        mainTitle.textContent = product.tagline || product.name;
    }

    const description = document.querySelector(".description");
    if (description) {
        description.textContent = product.description;
    }

    const featuresList = document.querySelector(".features");
    if (featuresList) {
        featuresList.innerHTML = "";
        product.features.forEach(feature => {
            const li = document.createElement("li");
            li.textContent = feature;
            featuresList.appendChild(li);
        });
    }

    const videoSource = document.querySelector("video source");
    if (videoSource) {
        videoSource.src = resolveAssetPath(product.video);
        const videoElement = document.querySelector("video");
        if (videoElement) {
            videoElement.load();
        }
    }

    const infoContainer = document.querySelector(".product-info");
    if (infoContainer) {
        const favoriteButton = document.createElement("button");
        favoriteButton.className = "favorite-btn";
        favoriteButton.textContent = isFavorite(product.id) ? "❤️ במועדפים" : "♡ הוסף למועדפים";
        favoriteButton.style.cssText = `
            margin-top: 12px;
            padding: 10px 16px;
            border: none;
            border-radius: 999px;
            background: #ff6b6b;
            color: white;
            cursor: pointer;
        `;
        favoriteButton.addEventListener("click", () => {
            if (isFavorite(product.id)) {
                removeFromFavorites(product.id);
                favoriteButton.textContent = "♡ הוסף למועדפים";
            } else {
                addToFavorites(product.id);
                favoriteButton.textContent = "❤️ במועדפים";
            }
        });

        const ratingBox = document.createElement("div");
        ratingBox.innerHTML = `<p style="margin: 8px 0 4px; font-weight: bold;">דרג את המוצר:</p>`;

        [1, 2, 3, 4, 5].forEach(star => {
            const starButton = document.createElement("button");
            starButton.textContent = "⭐";
            starButton.style.cssText = "border: none; background: transparent; font-size: 20px; cursor: pointer;";
            starButton.addEventListener("click", () => {
                rateProduct(product.id, star);
                showTemporaryMessage(`דירגת את ${product.name} ב-${star} כוכבים`);
            });
            ratingBox.appendChild(starButton);
        });

        if (!infoContainer.querySelector(".favorite-btn")) {
            infoContainer.appendChild(favoriteButton);
        }
        if (!infoContainer.querySelector(".rating-box")) {
            ratingBox.className = "rating-box";
            infoContainer.appendChild(ratingBox);
        }
    }

    setTimeout(() => {
        const mainSection = document.querySelector(".patent-container");
        if (mainSection) {
            mainSection.style.opacity = "0";
            mainSection.style.transition = "opacity 0.5s ease-in";
            setTimeout(() => {
                mainSection.style.opacity = "1";
            }, 50);
        }
    }, 100);
};

document.addEventListener("DOMContentLoaded", () => {
    if (window.location.pathname.includes("des_proudct")) {
        loadProductDetails();
        setTimeout(() => animateStepNumbers(), 500);
    } else if (window.location.pathname.includes("Proudct")) {
        loadProducts();
    }
});

console.log("✅ search.js טוען בהצלחה");
