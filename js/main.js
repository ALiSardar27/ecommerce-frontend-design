document.addEventListener('DOMContentLoaded', () => {
    // Product Data
    const products = [
        {
            id: 1,
            title: "Canon Camera EOS 2000, Black 10x zoom",
            price: 998.00,
            oldPrice: 1128.00,
            rating: 4.5,
            orders: 154,
            shipping: "Free Shipping",
            description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
            image: "assets/Image/tech/image 23.png",
            category: "Electronics",
            brand: "Samsung", // Simulated brand
            features: ["Metallic", "8GB Ram"], // Simulated features
            condition: "Brand new"
        },
        {
            id: 2,
            title: "GoPro HERO6 4K Action Camera - Black",
            price: 998.00,
            oldPrice: null,
            rating: 4.5,
            orders: 154,
            shipping: "Free Shipping",
            description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit",
            image: "assets/Image/tech/image 29.png",
            category: "Smartphones", // Simulated
            brand: "Apple", // Simulated
            features: ["Plastic cover", "Large Memory"],
            condition: "Refurbished"
        },
        {
            id: 3,
            title: "GoPro HERO6 4K Action Camera - Black",
            price: 998.00,
            oldPrice: null,
            rating: 4.5,
            orders: 154,
            shipping: "Free Shipping",
            description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit",
            image: "assets/Image/tech/6.png",
            category: "Modern tech",
            brand: "Huawei",
            features: ["Super power"],
            condition: "Old items"
        },
        {
            id: 4,
            title: "GoPro HERO6 4K Action Camera - Black",
            price: 998.00,
            oldPrice: null,
            rating: 4.5,
            orders: 154,
            shipping: "Free Shipping",
            description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit",
            image: "assets/Image/tech/image 86.png",
            category: "Mobile accessory",
            brand: "Pocco",
            features: ["Metallic"],
            condition: "Brand new"
        },
        {
            id: 5,
            title: "GoPro HERO6 4K Action Camera - Black",
            price: 998.00,
            oldPrice: 1128.00,
            rating: 4.5,
            orders: 154,
            shipping: "Free Shipping",
            description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit",
            image: "assets/Image/tech/image 23.png",
            category: "Electronics",
            brand: "Lenovo",
            features: ["8GB Ram"],
            condition: "Any"
        },
        {
            id: 6,
            title: "GoPro HERO6 4K Action Camera - Black",
            price: 998.00,
            oldPrice: null,
            rating: 4.5,
            orders: 154,
            shipping: "Free Shipping",
            description: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit",
            image: "assets/Image/tech/8.png",
            category: "Mobile accessory",
            brand: "Samsung",
            features: ["Large Memory"],
            condition: "Refurbished"
        }
    ];

    const productGrid = document.querySelector('.product-grid');
    const totalItemsBadge = document.querySelector('.total-items');

    // Filter Inputs
    const categoryLinks = document.querySelectorAll('.filter-list li');
    const brandCheckboxes = document.querySelectorAll('.sidebar-section:nth-child(2) input[type="checkbox"]');
    const featureCheckboxes = document.querySelectorAll('.sidebar-section:nth-child(3) input[type="checkbox"]');
    const priceMinInput = document.getElementById('min-price');
    const priceMaxInput = document.getElementById('max-price');
    const priceRangeSlider = document.querySelector('.range-slider');
    const priceApplyBtn = document.getElementById('apply-btn');
    const conditionRadios = document.querySelectorAll('input[name="cond"]');
    const ratingCheckboxes = document.querySelectorAll('.sidebar-section:nth-child(6) input[type="checkbox"]');
    const searchInput = document.querySelector('.header-row .search-box input');
    const searchBtn = document.querySelector('.header-row .search-box button');

    // State for filters
    let activeFilters = {
        category: null,
        brands: [],
        features: [],
        minPrice: 0,
        maxPrice: 1000,
        condition: 'Any',
        ratings: [],
        search: ''
    };

    // Helper to generate stars HTML
    function getStarsHTML(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                stars += '<span style="color: #ff9017;">⭐</span>'; // Simplified star for demo
            } else {
                stars += '<span style="color: #dee2e6;">☆</span>';
            }
        }
        // Improve star visual with existing design classes if possible, currently using text
        // Reverting to the HTML structure from original file for consistency
        return '<span style="color: #ff9017;">⭐⭐⭐⭐☆</span>'; // Static for now as logic is complex without partial stars
    }

    function renderProducts(productsToRender) {
        productGrid.innerHTML = ''; // Clear existing

        if (productsToRender.length === 0) {
            productGrid.innerHTML = '<div style="padding: 20px; grid-column: 1/-1; text-align: center;">No products found matching your criteria.</div>';
            totalItemsBadge.innerHTML = `0 items found`;
            return;
        }

        totalItemsBadge.innerHTML = `${productsToRender.length} items found`;

        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');

            const oldPriceHtml = product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : '';

            productCard.innerHTML = `
                <button class="fav-btn">
                    <i class="fa-regular fa-heart"></i>
                </button>
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="product-info">
                    <span class="product-title">${product.title}</span>
                    <div class="product-price-row">
                        <div>
                            <span class="price">$${product.price.toFixed(2)}</span>
                            ${oldPriceHtml}
                        </div>
                    </div>
                    <div class="product-rating">
                        <span style="color: #ff9017;">⭐⭐⭐⭐☆</span> 
                        <span style="color: #ff9017; font-weight: 500;">${product.rating}</span> 
                        <span class="dot-separator">•</span> 
                        <span class="orders-count">${product.orders} orders</span> 
                        <span class="dot-separator">•</span> 
                        <span class="free-shipping">${product.shipping}</span>
                    </div>
                    <p class="product-desc">${product.description}</p>
                    <a href="#" class="view-details-btn">View details</a>
                </div>
            `;
            productGrid.appendChild(productCard);
        });
    }

    // Filter Logic
    function applyFilters() {
        let filtered = products.filter(product => {
            // Category
            if (activeFilters.category && activeFilters.category !== 'See all' && product.category !== activeFilters.category) {
                return false;
            }
            // Brands
            if (activeFilters.brands.length > 0 && !activeFilters.brands.includes(product.brand)) {
                return false;
            }
            // Features
            if (activeFilters.features.length > 0) {
                const hasFeature = activeFilters.features.some(f => product.features.includes(f));
                if (!hasFeature) return false;
            }
            // Price
            if (product.price < activeFilters.minPrice || product.price > activeFilters.maxPrice) {
                return false;
            }
            // Condition
            if (activeFilters.condition !== 'Any' && product.condition !== activeFilters.condition) {
                return false;
            }
            // Search
            if (activeFilters.search) {
                const term = activeFilters.search.toLowerCase();
                if (!product.title.toLowerCase().includes(term) && !product.description.toLowerCase().includes(term)) {
                    return false;
                }
            }

            return true;
        });

        renderProducts(filtered);
    }

    // Event Listeners

    // Category
    categoryLinks.forEach(link => {
        link.style.cursor = 'pointer';
        link.addEventListener('click', (e) => {
            // Visual feedback
            categoryLinks.forEach(l => l.style.fontWeight = 'normal');
            e.target.style.fontWeight = 'bold';

            activeFilters.category = e.target.innerText.trim();
            applyFilters();
        });
    });

    // Brands
    brandCheckboxes.forEach(cb => {
        // Init state from HTML checked status? No, let's reset or sync.
        // Let's assume unchecked by default for logic simplicity or sync with UI
        // We need to associate the checkbox with the label text.
        const label = cb.closest('label').textContent.trim();

        cb.addEventListener('change', () => {
            if (cb.checked) {
                activeFilters.brands.push(label);
            } else {
                activeFilters.brands = activeFilters.brands.filter(b => b !== label);
            }
            applyFilters();
        });

        // Initialize state based on HTML
        if (cb.checked) activeFilters.brands.push(label);
    });

    // Features
    featureCheckboxes.forEach(cb => {
        const label = cb.closest('label').textContent.trim();
        cb.addEventListener('change', () => {
            if (cb.checked) {
                activeFilters.features.push(label);
            } else {
                activeFilters.features = activeFilters.features.filter(f => f !== label);
            }
            applyFilters();
        });
        if (cb.checked) activeFilters.features.push(label);
    });

    // Price
    priceApplyBtn.addEventListener('click', () => {
        activeFilters.minPrice = parseFloat(priceMinInput.value) || 0;
        activeFilters.maxPrice = parseFloat(priceMaxInput.value) || 10000;
        applyFilters();
    });

    priceRangeSlider.addEventListener('input', (e) => {
        // Update max input for visual
        activeFilters.maxPrice = parseFloat(e.target.value);
        priceMaxInput.value = e.target.value;
        applyFilters();
    });

    // Condition
    conditionRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                const label = radio.closest('label').textContent.trim();
                activeFilters.condition = label;
                applyFilters();
            }
        });
        // Init
        if (radio.checked) activeFilters.condition = radio.closest('label').textContent.trim();
    });

    // Search
    function handleSearch() {
        activeFilters.search = searchInput.value;
        applyFilters();
    }
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('input', handleSearch); // Real-time search

    // View Toggle Code (Preserved)
    const viewBtns = document.querySelectorAll('.view-btn');
    if (viewBtns.length && productGrid) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                viewBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const icon = btn.querySelector('i');
                if (icon.classList.contains('fa-list')) {
                    productGrid.classList.add('list-view');
                } else {
                    productGrid.classList.remove('list-view');
                }
            });
        });
    }

    // Initial Render
    applyFilters();
});
