// ===== HOME PAGE SCRIPT =====
// Handles: category sidebar (render + expand/collapse + filtering),
// product grid (render + quantity stepper + add-to-cart + wishlist), search box.

document.addEventListener('DOMContentLoaded', function () {

  // ---------- DATA ----------

  const categories = [
    { id: 'fresh-vegetables', name: 'Fresh Vegetables', icon: '🥬', subitems: ['Leafy Greens', 'Root Vegetables', 'Peppers'] },
    { id: 'diet-foods', name: 'Diet Foods', icon: '🍆', subitems: ['Whole Eggs', 'Boiled Potatoes'] },
    { id: 'diet-nutrition', name: 'Diet Nutrition', icon: '🥑', subitems: ['Avocados', 'Protein Bars', 'Superfoods'] },
    { id: 'fast-food-items', name: 'Fast Food Items', icon: '🥪', subitems: ['Chips & Snacks', 'Cookies', 'Frozen Meals'] },
    { id: 'fruits-items', name: 'Fruits Items', icon: '🍉', subitems: ['Apples', 'Melons', 'Berries', 'Citrus'] },
    { id: 'healthy-foods', name: 'Healthy Foods', icon: '🥥', subitems: ['Granola', 'Nuts & Seeds', 'Whole Grains'] },
    { id: 'grocery-items', name: 'Grocery Items', icon: '🧅', subitems: ['Onions & Garlic', 'Pantry Staples'] },
    { id: 'quality-milk', name: 'Quality Milk', icon: '🥛', subitems: ['Boiled Milk', 'Mixed Milk'] },
    { id: 'cold-drinks', name: 'Cold Drinks', icon: '🥤', subitems: ['Soda', 'Juice', 'Iced Tea'] },
    { id: 'beaf-steak', name: 'Beaf Steak', icon: '🥩', subitems: ['Ribeye', 'Sirloin', 'Ground Beef'] },
    { id: 'vitamin-items', name: 'Vitamin Items', icon: '🍍', subitems: ['Vitamin C', 'Multivitamins'] }
  ];

  const products = [
    { id: 'p1', name: 'Freshness Guaranteed Mango Spears', price: '$3.99', oldPrice: null, unit: '1 each', category: 'fresh-vegetables', img: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&w=500&q=80', hasStepper: true, onSale: false },
    { id: 'p2', name: "Ruffles Party Size Cheddar & Sour Cream", price: '$15.00 - $25.00', oldPrice: null, unit: '1 each', category: 'fast-food-items', img: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p3', name: 'Fresh Cilantro', price: '$25.00 - $40.00', oldPrice: null, unit: '1 Bag', category: 'fresh-vegetables', img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p4', name: 'Fresh Organic Broccoli', price: '$5.00 - $8.00', oldPrice: null, unit: '1 each', category: 'fresh-vegetables', img: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p5', name: 'Coffee Brownie Bites', price: '$15.00 - $25.00', oldPrice: null, unit: '1 each', category: 'healthy-foods', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p6', name: 'Oreo Original Sandwich Cookies', price: '$10.00 - $20.00', oldPrice: null, unit: '1 each', category: 'fast-food-items', img: 'https://images.unsplash.com/photo-1548907040-4baa419e8a34?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p7', name: 'Organic Green Cabbage', price: '$1.50', oldPrice: '$1.99', unit: '1 each', category: 'fresh-vegetables', img: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: true },
    { id: 'p8', name: 'Tortilla Chips, Cantina Style', price: '$5.00 - $15.00', oldPrice: null, unit: '1 each', category: 'fast-food-items', img: 'https://images.unsplash.com/photo-1600952841320-db92ec4047ca?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p9', name: 'Calavo Fresh Avocados', price: '$25.00 - $40.00', oldPrice: null, unit: '1 Bag', category: 'diet-nutrition', img: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p10', name: 'Fresh Green Leaf Lettuce', price: '$2.50', oldPrice: '$2.74', unit: '1 each', category: 'fresh-vegetables', img: 'https://images.unsplash.com/photo-1622206151226-18ca2c9d680b?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: true },
    { id: 'p11', name: 'Greek Yogurt, Cookies & Cream', price: '$15.00 - $25.00', oldPrice: null, unit: '1 each', category: 'quality-milk', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p12', name: "Kettle Cooked Mesquite Potato Chips", price: '$5.00 - $15.00', oldPrice: null, unit: '1 each', category: 'fast-food-items', img: 'https://images.unsplash.com/photo-1621447504864-d8686f12c84a?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p13', name: 'Iceberg Garden Salad Blend', price: '$25.00 - $40.00', oldPrice: null, unit: '1 Bag', category: 'fresh-vegetables', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p14', name: 'Lightly Dried Cilantro', price: '$2.64', oldPrice: '$2.99', unit: '1 each', category: 'fresh-vegetables', img: 'https://images.unsplash.com/photo-1583663848850-46af132dc08e?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p15', name: "Bake Shop Chocolate Chip Cookies", price: '$25.00 - $50.00', oldPrice: null, unit: '1 each', category: 'healthy-foods', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false },
    { id: 'p16', name: 'Organic Firm Fresh White Onions', price: '$3.00 - $5.00', oldPrice: null, unit: '1 each', category: 'grocery-items', img: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=500&q=80', hasStepper: false, onSale: false }
  ];

  // ---------- STATE ----------

  const cart = {}; // { productId: qty }
  const wishlist = new Set();
  let activeCategory = 'all';
  let expandedCategoryId = null;

  // ---------- ELEMENTS ----------

  const sidebarEls = [
    document.getElementById('categorySidebar')
  ].filter(Boolean);

  const productsGrid = document.getElementById('productsGrid');
  const productsHeading = document.getElementById('productsHeading');
  const noProducts = document.getElementById('noProducts');
  const heroSearch = document.getElementById('heroSearch');
  const cartToast = document.getElementById('cartToast');
  const cartToastText = document.getElementById('cartToastText');

  // ---------- RENDER: CATEGORY SIDEBAR ----------

  function renderSidebar() {
    sidebarEls.forEach(function (sidebarEl) {
      sidebarEl.innerHTML = '';

      categories.forEach(function (cat) {
        const item = document.createElement('div');
        item.className = 'cat-item';
        if (cat.id === expandedCategoryId) item.classList.add('expanded');

        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'cat-row';
        if (cat.id === activeCategory) row.classList.add('active-cat');

        row.innerHTML =
          '<span class="cat-icon">' + cat.icon + '</span>' +
          '<span class="cat-name">' + cat.name + '</span>' +
          (cat.subitems.length
            ? '<svg class="cat-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            : '');

        row.addEventListener('click', function () {
          if (cat.subitems.length) {
            expandedCategoryId = expandedCategoryId === cat.id ? null : cat.id;
          }
          setActiveCategory(cat.id);
          renderSidebar();
        });

        item.appendChild(row);

        if (cat.subitems.length) {
          const subWrap = document.createElement('div');
          subWrap.className = 'cat-subitems';

          cat.subitems.forEach(function (sub) {
            const subBtn = document.createElement('button');
            subBtn.type = 'button';
            subBtn.className = 'sub-link';
            subBtn.textContent = sub;
            subBtn.addEventListener('click', function (e) {
              e.stopPropagation();
              setActiveCategory(cat.id); // sub-items filter by parent category (no per-item product data)
              renderSidebar();
            });
            subWrap.appendChild(subBtn);
          });

          item.appendChild(subWrap);
        }

        sidebarEl.appendChild(item);
      });
    });
  }

  function setActiveCategory(catId) {
    activeCategory = catId;
    renderProducts();
    updateHeading();
  }

  function updateHeading() {
    if (activeCategory === 'all') {
      productsHeading.textContent = 'All Products';
    } else {
      const cat = categories.find(function (c) { return c.id === activeCategory; });
      productsHeading.textContent = cat ? cat.name : 'All Products';
    }
  }

  // ---------- RENDER: PRODUCT GRID ----------

  function renderProducts() {
    const searchTerm = (heroSearch.value || '').trim().toLowerCase();

    const filtered = products.filter(function (p) {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = searchTerm === '' || p.name.toLowerCase().includes(searchTerm);
      return matchesCategory && matchesSearch;
    });

    productsGrid.innerHTML = '';
    noProducts.hidden = filtered.length !== 0;

    filtered.forEach(function (p) {
      const card = document.createElement('div');
      card.className = 'product-card';

      const qty = cart[p.id] || 1;
      const isWishlisted = wishlist.has(p.id);

      card.innerHTML =
        '<div class="product-image-wrap" data-id="' + p.id + '">' +
          (p.onSale ? '<span class="sale-badge">ON SALE</span>' : '') +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" class="product-img-clickable" data-id="' + p.id + '">' +
          '<button type="button" class="icon-btn wishlist-btn' + (isWishlisted ? ' wishlisted' : '') + '" data-id="' + p.id + '" aria-label="Add to wishlist">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="' + (isWishlisted ? 'currentColor' : 'none') + '"><path d="M12 21C12 21 4 14.5 4 9C4 5.5 6.5 3 10 3C11.5 3 12.5 3.8 12 5C11.5 3.8 12.5 3 14 3C17.5 3 20 5.5 20 9C20 14.5 12 21 12 21Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="product-price">' + p.price + (p.oldPrice ? '<span class="old-price">' + p.oldPrice + '</span>' : '') + '</div>' +
        '<div class="product-name">' + p.name + '</div>' +
        '<div class="product-unit">' + p.unit + '</div>' +
        (p.hasStepper
          ? '<div class="qty-stepper">' +
              '<button type="button" class="qty-minus" data-id="' + p.id + '" aria-label="Decrease quantity">−</button>' +
              '<span class="qty-value" data-qty-for="' + p.id + '">' + qty + '</span>' +
              '<button type="button" class="qty-plus" data-id="' + p.id + '" aria-label="Increase quantity">+</button>' +
            '</div>'
          : '<button type="button" class="add-to-cart-btn" data-id="' + p.id + '">Add to Cart</button>'
        );

      productsGrid.appendChild(card);
    });

    attachProductEvents();
  }

  function attachProductEvents() {
    // Open quick-view modal on image click
    Array.from(productsGrid.querySelectorAll('.product-img-clickable')).forEach(function (img) {
      img.addEventListener('click', function () {
        const id = img.getAttribute('data-id');
        openModal(id);
      });
    });

    // Wishlist toggle
    Array.from(productsGrid.querySelectorAll('.wishlist-btn')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        if (wishlist.has(id)) {
          wishlist.delete(id);
        } else {
          wishlist.add(id);
          showToast('Added to wishlist');
        }
        renderProducts();
      });
    });

    // Quantity stepper
    Array.from(productsGrid.querySelectorAll('.qty-minus')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        const current = cart[id] || 1;
        cart[id] = Math.max(1, current - 1);
        const valEl = productsGrid.querySelector('[data-qty-for="' + id + '"]');
        if (valEl) valEl.textContent = cart[id];
      });
    });

    Array.from(productsGrid.querySelectorAll('.qty-plus')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        const current = cart[id] || 1;
        cart[id] = current + 1;
        const valEl = productsGrid.querySelector('[data-qty-for="' + id + '"]');
        if (valEl) valEl.textContent = cart[id];
        showToast('Cart updated');
      });
    });

    // Add to cart button
    Array.from(productsGrid.querySelectorAll('.add-to-cart-btn')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-id');
        cart[id] = (cart[id] || 0) + 1;
        showToast('Added to cart');
      });
    });
  }

  // ---------- TOAST ----------

  let toastTimeout = null;

  function showToast(message) {
    cartToastText.textContent = message;
    cartToast.classList.add('visible');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      cartToast.classList.remove('visible');
    }, 2200);
  }

  // ---------- QUICK VIEW MODAL ----------

  const modalOverlay = document.getElementById('modalOverlay');
  const modalBox = document.getElementById('modalBox');
  const modalClose = document.getElementById('modalClose');
  const modalThumbs = document.getElementById('modalThumbs');
  const modalMainImg = document.getElementById('modalMainImg');
  const modalName = document.getElementById('modalName');
  const modalUnit = document.getElementById('modalUnit');
  const modalPrice = document.getElementById('modalPrice');
  const modalOldPrice = document.getElementById('modalOldPrice');
  const modalDiscount = document.getElementById('modalDiscount');
  const modalStock = document.getElementById('modalStock');
  const modalQtyValue = document.getElementById('modalQtyValue');
  const modalQtyMinus = document.getElementById('modalQtyMinus');
  const modalQtyPlus = document.getElementById('modalQtyPlus');
  const modalAddBtn = document.getElementById('modalAddBtn');
  const modalWishlistBtn = document.getElementById('modalWishlistBtn');
  const modalShareBtn = document.getElementById('modalShareBtn');
  const modalTags = document.getElementById('modalTags');

  let currentModalProduct = null;
  let modalQty = 1;

  // Deterministic "stock left" number so it doesn't jump around on re-render
  function stockForProduct(id) {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % 90;
    return 15 + hash;
  }

  const sampleTags = ['Fresh food', 'Organic', 'Dry Food', 'Farm Grown'];

  function openModal(id) {
    const product = products.find(function (p) { return p.id === id; });
    if (!product) return;

    currentModalProduct = product;
    modalQty = cart[id] || 1;

    // Gallery: main image + 2 repeated angles (same photo, since we only store one image per product)
    const galleryImages = [product.img, product.img, product.img];

    modalThumbs.innerHTML = '';
    galleryImages.forEach(function (src, index) {
      const thumb = document.createElement('div');
      thumb.className = 'modal-thumb' + (index === 0 ? ' active-thumb' : '');
      thumb.innerHTML = '<img src="' + src + '" alt="' + product.name + ' thumbnail ' + (index + 1) + '">';
      thumb.addEventListener('click', function () {
        modalMainImg.src = src;
        Array.from(modalThumbs.querySelectorAll('.modal-thumb')).forEach(function (t) {
          t.classList.remove('active-thumb');
        });
        thumb.classList.add('active-thumb');
      });
      modalThumbs.appendChild(thumb);
    });

    modalMainImg.src = product.img;
    modalMainImg.alt = product.name;
    modalName.textContent = product.name;
    modalUnit.textContent = product.unit;
    modalPrice.textContent = product.oldPrice ? product.price : product.price;
    modalOldPrice.textContent = product.oldPrice || '';
    modalOldPrice.style.display = product.oldPrice ? 'inline' : 'none';

    if (product.oldPrice) {
      const oldNum = parseFloat(product.oldPrice.replace('$', ''));
      const newNum = parseFloat(product.price.replace('$', ''));
      const pct = Math.round(((oldNum - newNum) / oldNum) * 100);
      modalDiscount.textContent = pct + '% OFF';
      modalDiscount.hidden = false;
    } else {
      modalDiscount.hidden = true;
    }

    modalStock.textContent = 'Only ' + stockForProduct(product.id) + ' item left!';
    modalQtyValue.textContent = modalQty;

    modalWishlistBtn.classList.toggle('wishlisted', wishlist.has(product.id));

    modalTags.innerHTML = '';
    sampleTags.forEach(function (tag) {
      const span = document.createElement('span');
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
    currentModalProduct = null;
  }

  modalClose.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) closeModal();
  });

  modalQtyMinus.addEventListener('click', function () {
    modalQty = Math.max(1, modalQty - 1);
    modalQtyValue.textContent = modalQty;
  });

  modalQtyPlus.addEventListener('click', function () {
    modalQty = modalQty + 1;
    modalQtyValue.textContent = modalQty;
  });

  modalAddBtn.addEventListener('click', function () {
    if (!currentModalProduct) return;
    cart[currentModalProduct.id] = modalQty;
    showToast('Added to cart');
    closeModal();
    renderProducts();
  });

  modalWishlistBtn.addEventListener('click', function () {
    if (!currentModalProduct) return;
    const id = currentModalProduct.id;
    if (wishlist.has(id)) {
      wishlist.delete(id);
      modalWishlistBtn.classList.remove('wishlisted');
    } else {
      wishlist.add(id);
      modalWishlistBtn.classList.add('wishlisted');
      showToast('Added to wishlist');
    }
  });

  modalShareBtn.addEventListener('click', function () {
    showToast('Link copied to clipboard');
  });

  // ---------- SEARCH ----------

  heroSearch.addEventListener('input', function () {
    renderProducts();
  });

  // ---------- INIT ----------

  renderSidebar();
  renderProducts();
});
