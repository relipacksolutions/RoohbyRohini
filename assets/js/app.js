/**
 * Rooh by Rohini - E-Commerce Web Application Logic
 * Brand: Rooh by Rohini ("... Where Fashion Meets Soul")
 */

(function () {
  "use strict";

  // State Management
  const state = {
    currentCategory: "All",
    searchQuery: "",
    sortBy: "featured",
    wishlist: JSON.parse(localStorage.getItem("rooh_wishlist") || "[]"),
    activeModalProduct: null,
    activeModalImageIndex: 0,
    heroCurrentSlide: 0,
    heroAutoTimer: null,
    whatsappNumber: localStorage.getItem("rooh_whatsapp_number") || ROOH_STORE_CONFIG.whatsappNumber
  };

  // DOM Elements
  const DOM = {
    // Header
    siteHeader: document.querySelector(".site-header"),
    wishlistCountBadge: document.getElementById("wishlistCountBadge"),
    wishlistToggleBtn: document.getElementById("wishlistToggleBtn"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNavDrawer: document.getElementById("mobileNavDrawer"),
    mobileDrawerClose: document.getElementById("mobileDrawerClose"),
    
    // Hero Slider
    heroSlider: document.getElementById("heroSlider"),
    heroSliderPrev: document.getElementById("heroSliderPrev"),
    heroSliderNext: document.getElementById("heroSliderNext"),
    heroSliderDots: document.getElementById("heroSliderDots"),
    
    // Catalog & Filters
    categoryTabs: document.getElementById("categoryTabs"),
    catalogSearchInput: document.getElementById("catalogSearchInput"),
    searchClearBtn: document.getElementById("searchClearBtn"),
    sortSelect: document.getElementById("sortSelect"),
    catalogCountBadge: document.getElementById("catalogCountBadge"),
    productsGrid: document.getElementById("productsGrid"),
    catalogEmpty: document.getElementById("catalogEmpty"),
    
    // Product Detail Modal
    productModal: document.getElementById("productModal"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalMainImg: document.getElementById("modalMainImg"),
    modalGalleryBadge: document.getElementById("modalGalleryBadge"),
    modalGalleryCounter: document.getElementById("modalGalleryCounter"),
    modalGalleryPrev: document.getElementById("modalGalleryPrev"),
    modalGalleryNext: document.getElementById("modalGalleryNext"),
    modalThumbsRow: document.getElementById("modalThumbsRow"),
    modalSku: document.getElementById("modalSku"),
    modalTitle: document.getElementById("modalTitle"),
    modalTagline: document.getElementById("modalTagline"),
    modalPrice: document.getElementById("modalPrice"),
    modalMrp: document.getElementById("modalMrp"),
    modalSavings: document.getElementById("modalSavings"),
    modalFabric: document.getElementById("modalFabric"),
    modalColor: document.getElementById("modalColor"),
    modalPieces: document.getElementById("modalPieces"),
    modalDimensions: document.getElementById("modalDimensions"),
    modalDescription: document.getElementById("modalDescription"),
    modalHighlights: document.getElementById("modalHighlights"),
    modalWhatsappBtn: document.getElementById("modalWhatsappBtn"),
    modalWishlistBtn: document.getElementById("modalWishlistBtn"),
    modalCopyMsgBtn: document.getElementById("modalCopyMsgBtn"),
    
    // Wishlist Drawer
    wishlistDrawer: document.getElementById("wishlistDrawer"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    drawerCloseBtn: document.getElementById("drawerCloseBtn"),
    drawerItemsList: document.getElementById("drawerItemsList"),
    drawerEmptyMsg: document.getElementById("drawerEmptyMsg"),
    drawerFooter: document.getElementById("drawerFooter"),
    drawerWhatsappAllBtn: document.getElementById("drawerWhatsappAllBtn"),
    
    // Phone Setting Modal
    phoneSettingBtn: document.getElementById("phoneSettingBtn"),
    phoneModal: document.getElementById("phoneModal"),
    phoneModalClose: document.getElementById("phoneModalClose"),
    phoneInput: document.getElementById("phoneInput"),
    savePhoneBtn: document.getElementById("savePhoneBtn"),
    resetPhoneBtn: document.getElementById("resetPhoneBtn"),
    
    // Toast Container
    toastContainer: document.getElementById("toastContainer")
  };

  /* ==========================================================================
     Helper Utilities
     ========================================================================== */
  function formatPrice(num) {
    return ROOH_STORE_CONFIG.currency + Number(num).toLocaleString("en-IN");
  }

  function showToast(message, icon = "✨") {
    if (!DOM.toastContainer) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    DOM.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(-100%)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  /* ==========================================================================
     Hero Slider Implementation (Nike Campaign-Tile Standard)
     ========================================================================== */
  function initHeroSlider() {
    const featured = ROOH_STORE.getFeaturedProducts();
    if (!DOM.heroSlider || featured.length === 0) return;

    DOM.heroSlider.innerHTML = "";
    DOM.heroSliderDots.innerHTML = "";

    featured.forEach((product, idx) => {
      // Build Slide as full-bleed Campaign Tile
      const slide = document.createElement("div");
      slide.className = "hero-slide";
      slide.setAttribute("data-index", idx);

      const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

      slide.innerHTML = `
        <div class="campaign-tile-bg">
          <img src="${product.images[0].url}" alt="${product.images[0].alt}" class="campaign-tile-img" loading="${idx === 0 ? "eager" : "lazy"}" />
          <div class="campaign-tile-overlay"></div>
        </div>
        <div class="campaign-tile-content">
          <div class="campaign-kicker">${product.category} · ${product.badge || "EXCLUSIVE"}</div>
          <h1 class="campaign-title">${product.name}</h1>
          <p class="campaign-subtitle">${product.tagline}</p>
          <div class="campaign-price-strip">
            <span class="campaign-price">${formatPrice(product.price)}</span>
            <span class="campaign-mrp">${formatPrice(product.mrp)}</span>
            <span class="campaign-save">Save ${discountPercent}%</span>
          </div>
          <div class="campaign-actions">
            <button class="btn btn-outline-on-image hero-view-btn" data-product-id="${product.id}">
              Explore Collection
            </button>
            <button class="btn btn-primary hero-whatsapp-btn" data-product-id="${product.id}">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.587 1.954.918 3.125.918 3.181 0 5.768-2.586 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0-2c4.281 0 7.768 3.486 7.768 7.768 0 4.281-3.487 7.767-7.768 7.767-1.373 0-2.656-.37-3.791-1.019l-4.24 1.114 1.135-4.148c-.732-1.189-1.164-2.55-1.164-3.714 0-4.282 3.486-7.768 7.768-7.768z"/></svg>
              Order on WhatsApp
            </button>
          </div>
        </div>
      `;

      DOM.heroSlider.appendChild(slide);

      // Dot
      const dot = document.createElement("button");
      dot.className = `slider-dot ${idx === 0 ? "active" : ""}`;
      dot.setAttribute("aria-label", `Slide ${idx + 1}`);
      dot.addEventListener("click", () => goToHeroSlide(idx));
      DOM.heroSliderDots.appendChild(dot);
    });

    // Attach Click Handlers inside Hero Slides
    DOM.heroSlider.querySelectorAll(".hero-whatsapp-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const pid = e.currentTarget.getAttribute("data-product-id");
        const prod = ROOH_STORE.getProductById(pid);
        if (prod) openWhatsAppForProduct(prod);
      });
    });

    DOM.heroSlider.querySelectorAll(".hero-view-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const pid = e.currentTarget.getAttribute("data-product-id");
        const prod = ROOH_STORE.getProductById(pid);
        if (prod) openProductModal(prod);
      });
    });

    // Slider Controls
    if (DOM.heroSliderPrev) {
      DOM.heroSliderPrev.addEventListener("click", () => prevHeroSlide());
    }
    if (DOM.heroSliderNext) {
      DOM.heroSliderNext.addEventListener("click", () => nextHeroSlide());
    }

    startHeroAutoPlay();
    // Mobile Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    if (DOM.heroSlider) {
      DOM.heroSlider.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      DOM.heroSlider.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchEndX - touchStartX;
        if (Math.abs(diff) > 40) {
          if (diff < 0) nextHeroSlide();
          else prevHeroSlide();
        }
      }, { passive: true });
    }

    const modalViewport = document.querySelector(".gallery-viewport-wrapper");
    if (modalViewport) {
      modalViewport.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      modalViewport.addEventListener("touchend", (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchEndX - touchStartX;
        if (Math.abs(diff) > 40) {
          if (diff < 0) nextModalImage();
          else prevModalImage();
        }
      }, { passive: true });
    }


    // Pause on Hover
    const heroContainer = document.querySelector(".hero-slider-container");
    if (heroContainer) {
      heroContainer.addEventListener("mouseenter", stopHeroAutoPlay);
      heroContainer.addEventListener("mouseleave", startHeroAutoPlay);
    }
  }

  function goToHeroSlide(index) {
    const total = ROOH_STORE.getFeaturedProducts().length;
    state.heroCurrentSlide = (index + total) % total;
    if (DOM.heroSlider) {
      DOM.heroSlider.style.transform = `translateX(-${state.heroCurrentSlide * 100}%)`;
    }
    const dots = DOM.heroSliderDots.querySelectorAll(".slider-dot");
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === state.heroCurrentSlide);
    });
  }

  function nextHeroSlide() {
    goToHeroSlide(state.heroCurrentSlide + 1);
  }

  function prevHeroSlide() {
    goToHeroSlide(state.heroCurrentSlide - 1);
  }

  function startHeroAutoPlay() {
    stopHeroAutoPlay();
    state.heroAutoTimer = setInterval(nextHeroSlide, 5500);
  }

  function stopHeroAutoPlay() {
    if (state.heroAutoTimer) {
      clearInterval(state.heroAutoTimer);
      state.heroAutoTimer = null;
    }
  }

  /* ==========================================================================
     Category Tabs & Catalog Filter
     ========================================================================== */
  function initCategoryTabs() {
    if (!DOM.categoryTabs) return;
    const categories = ROOH_STORE.getAllCategories();
    DOM.categoryTabs.innerHTML = "";

    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = `category-tab ${cat === state.currentCategory ? "active" : ""}`;
      btn.textContent = cat === "All" ? "All Collections" : cat;
      btn.addEventListener("click", () => {
        state.currentCategory = cat;
        DOM.categoryTabs.querySelectorAll(".category-tab").forEach(t => t.classList.remove("active"));
        btn.classList.add("active");
        renderProductsCatalog();
      });
      DOM.categoryTabs.appendChild(btn);
    });
  }

  /* ==========================================================================
     Catalog Rendering Function ("A function for showing all of my products")
     ========================================================================== */
  function renderProductsCatalog() {
    if (!DOM.productsGrid) return;

    const filtered = ROOH_STORE.filterProducts(
      state.currentCategory,
      state.searchQuery,
      state.sortBy
    );

    // Update Counter
    if (DOM.catalogCountBadge) {
      DOM.catalogCountBadge.textContent = `Showing ${filtered.length} of ${ROOH_STORE.products.length} pieces`;
    }

    if (filtered.length === 0) {
      DOM.productsGrid.innerHTML = "";
      if (DOM.catalogEmpty) DOM.catalogEmpty.style.display = "block";
      return;
    }

    if (DOM.catalogEmpty) DOM.catalogEmpty.style.display = "none";
    DOM.productsGrid.innerHTML = "";

    filtered.forEach(product => {
      const card = createProductCardElement(product);
      DOM.productsGrid.appendChild(card);
    });
  }

  function createProductCardElement(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.setAttribute("data-id", product.id);

    const isWishlisted = state.wishlist.includes(product.id);
    const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

    card.innerHTML = `
      <div class="product-media" data-action="quick-view">
        <span class="product-badge">${product.badge || "Handcrafted"}</span>
        <button class="wishlist-toggle-btn ${isWishlisted ? "active" : ""}" data-action="toggle-wishlist" aria-label="Add to Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <img src="${product.images[0].url}" alt="${product.images[0].alt}" class="product-card-img" loading="lazy" />
      </div>
      <div class="product-info">
        <div class="swatch-dot-row">
          <span class="swatch-dot active" title="${product.color}"></span>
          <span class="swatch-dot" style="background: #cacacb;" title="Natural Handloom Silk"></span>
          <span class="swatch-dot" style="background: #39393b;" title="Zari Border Accent"></span>
          <span class="swatch-count">${product.images.length} Views</span>
        </div>
        <h3 class="product-title" data-action="quick-view">${product.name}</h3>
        <p class="product-subtitle">${product.category} · ${product.pieces.includes("3") ? "3 Piece Set" : "2 Piece Set"}</p>
        <div class="product-price-row">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="product-mrp">${formatPrice(product.mrp)}</span>
          <span class="badge-sale-text">${discountPercent}% off</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-card-whatsapp" data-action="buy-whatsapp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.587 1.954.918 3.125.918 3.181 0 5.768-2.586 5.768-5.768.001-3.182-2.585-5.768-5.768-5.768zm0-2c4.281 0 7.768 3.486 7.768 7.768 0 4.281-3.487 7.767-7.768 7.767-1.373 0-2.656-.37-3.791-1.019l-4.24 1.114 1.135-4.148c-.732-1.189-1.164-2.55-1.164-3.714 0-4.282 3.486-7.768 7.768-7.768z"/></svg>
            Buy on WhatsApp
          </button>
        </div>
      </div>
    `;

    // Event Delegation for Card
    card.addEventListener("click", (e) => {
      const target = e.target.closest("[data-action]");
      if (!target) return;
      const action = target.getAttribute("data-action");

      if (action === "toggle-wishlist") {
        e.stopPropagation();
        toggleWishlist(product.id);
        const icon = target.querySelector("svg");
        const isNowWishlisted = state.wishlist.includes(product.id);
        target.classList.toggle("active", isNowWishlisted);
        icon.setAttribute("fill", isNowWishlisted ? "currentColor" : "none");
      } else if (action === "buy-whatsapp") {
        e.stopPropagation();
        openWhatsAppForProduct(product);
      } else if (action === "quick-view") {
        openProductModal(product);
      }
    });

    return card;
  }

  /* ==========================================================================
     Interactive Product Detail Modal & Multi-Image Slider
     ========================================================================== */
  function openProductModal(product) {
    state.activeModalProduct = product;
    state.activeModalImageIndex = 0;

    // Populate Fields
    DOM.modalSku.textContent = `SKU: ${product.code}`;
    DOM.modalTitle.textContent = product.name;
    DOM.modalTagline.textContent = product.tagline;
    DOM.modalPrice.textContent = formatPrice(product.price);
    DOM.modalMrp.textContent = formatPrice(product.mrp);

    const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
    DOM.modalSavings.textContent = `You save ${formatPrice(product.mrp - product.price)} (${discount}%)`;

    DOM.modalFabric.textContent = product.fabric;
    DOM.modalColor.textContent = product.color;
    DOM.modalPieces.textContent = product.pieces;
    DOM.modalDimensions.textContent = product.dimensions;
    DOM.modalDescription.textContent = product.description;

    // Highlights
    DOM.modalHighlights.innerHTML = "";
    product.highlights.forEach(h => {
      const li = document.createElement("li");
      li.textContent = h;
      DOM.modalHighlights.appendChild(li);
    });

    // Wishlist Button in Modal
    updateModalWishlistBtn();

    // Render Gallery Slider & Thumbnails
    renderModalGallerySlider();

    // Open Modal
    DOM.productModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    DOM.productModal.classList.remove("active");
    document.body.style.overflow = "";
    state.activeModalProduct = null;
  }

  function renderModalGallerySlider() {
    const product = state.activeModalProduct;
    if (!product || !product.images) return;

    const currentImg = product.images[state.activeModalImageIndex];
    DOM.modalMainImg.src = currentImg.url;
    DOM.modalMainImg.alt = currentImg.alt || product.name;
    DOM.modalGalleryBadge.textContent = currentImg.title || "Product View";
    DOM.modalGalleryCounter.textContent = `${state.activeModalImageIndex + 1} of ${product.images.length}`;

    // Render Thumbnails
    DOM.modalThumbsRow.innerHTML = "";
    product.images.forEach((img, idx) => {
      const thumbBtn = document.createElement("button");
      thumbBtn.className = `gallery-thumb-btn ${idx === state.activeModalImageIndex ? "active" : ""}`;
      thumbBtn.setAttribute("aria-label", `View ${img.title}`);
      thumbBtn.innerHTML = `<img src="${img.url}" alt="${img.alt}" class="gallery-thumb-img" />`;
      thumbBtn.addEventListener("click", () => {
        state.activeModalImageIndex = idx;
        renderModalGallerySlider();
      });
      DOM.modalThumbsRow.appendChild(thumbBtn);
    });
  }

  function nextModalImage() {
    if (!state.activeModalProduct) return;
    const total = state.activeModalProduct.images.length;
    state.activeModalImageIndex = (state.activeModalImageIndex + 1) % total;
    renderModalGallerySlider();
  }

  function prevModalImage() {
    if (!state.activeModalProduct) return;
    const total = state.activeModalProduct.images.length;
    state.activeModalImageIndex = (state.activeModalImageIndex - 1 + total) % total;
    renderModalGallerySlider();
  }

  function updateModalWishlistBtn() {
    if (!state.activeModalProduct || !DOM.modalWishlistBtn) return;
    const isWishlisted = state.wishlist.includes(state.activeModalProduct.id);
    DOM.modalWishlistBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
      </svg>
      ${isWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
    `;
    DOM.modalWishlistBtn.classList.toggle("btn-gold", isWishlisted);
    DOM.modalWishlistBtn.classList.toggle("btn-outline", !isWishlisted);
  }

  /* ==========================================================================
     WhatsApp Inquiry Generator (Buy Now Option)
     ========================================================================== */
  function openWhatsAppForProduct(product) {
    const rawNumber = state.whatsappNumber.replace(/[^0-9]/g, "");
    
    // Construct absolute image link for WhatsApp unfurling
    let fullImageUrl = product.images[0].url;
    if (!fullImageUrl.startsWith("http")) {
      const base = window.location.href.substring(0, window.location.href.lastIndexOf("/") + 1);
      fullImageUrl = base + fullImageUrl;
    }

    const messageLines = [
      `*Inquiry from Rooh by Rohini Online Boutique* ✨`,
      ``,
      `Namaste Rohini & Team! 🙏`,
      `I would like to purchase / inquire about this piece:`,
      ``,
      `🛍️ *Product:* ${product.name}`,
      `🏷️ *Product Code:* ${product.code}`,
      `🧵 *Fabric:* ${product.fabric}`,
      `🎨 *Color:* ${product.color}`,
      `💰 *Price:* ${ROOH_STORE_CONFIG.currency}${product.price.toLocaleString("en-IN")}`,
      `📐 *Pieces:* ${product.pieces}`,
      ``,
      `📸 *View Product Image:*`,
      `${fullImageUrl}`,
      ``,
      `Please let me know if this piece is available for dispatch. Kindly share delivery timeline and payment details. Thank you!`
    ];

    const encoded = encodeURIComponent(messageLines.join("\n"));
    const url = `https://wa.me/${rawNumber}?text=${encoded}`;

    showToast(`Redirecting to WhatsApp for ${product.name}...`, "💬");
    window.open(url, "_blank");
  }

  function copyProductInquiryMessage(product) {
    let fullImageUrl = product.images[0].url;
    if (!fullImageUrl.startsWith("http")) {
      const base = window.location.href.substring(0, window.location.href.lastIndexOf("/") + 1);
      fullImageUrl = base + fullImageUrl;
    }

    const message = [
      `*Inquiry from Rooh by Rohini Online Boutique* ✨`,
      `Product: ${product.name} (${product.code})`,
      `Fabric: ${product.fabric} | Color: ${product.color}`,
      `Price: ${ROOH_STORE_CONFIG.currency}${product.price.toLocaleString("en-IN")}`,
      `Product Image: ${fullImageUrl}`
    ].join("\n");

    navigator.clipboard.writeText(message).then(() => {
      showToast("Product inquiry details copied to clipboard!", "📋");
    }).catch(() => {
      showToast("Could not auto-copy, please use WhatsApp button directly.", "ℹ️");
    });
  }

  /* ==========================================================================
     Wishlist & Drawer Functionality
     ========================================================================== */
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const prod = ROOH_STORE.getProductById(productId);
    if (idx > -1) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed "${prod?.name}" from Wishlist`, "🤍");
    } else {
      state.wishlist.push(productId);
      showToast(`Added "${prod?.name}" to Wishlist!`, "❤️");
    }
    localStorage.setItem("rooh_wishlist", JSON.stringify(state.wishlist));
    updateWishlistUI();
  }

  function updateWishlistUI() {
    const count = state.wishlist.length;
    if (DOM.wishlistCountBadge) {
      DOM.wishlistCountBadge.textContent = count;
      DOM.wishlistCountBadge.style.display = count > 0 ? "flex" : "none";
    }

    // Refresh active states in catalog
    document.querySelectorAll(".wishlist-toggle-btn").forEach(btn => {
      const card = btn.closest(".product-card");
      if (card) {
        const id = card.getAttribute("data-id");
        const active = state.wishlist.includes(id);
        btn.classList.toggle("active", active);
        const icon = btn.querySelector("svg");
        if (icon) icon.setAttribute("fill", active ? "currentColor" : "none");
      }
    });

    renderWishlistDrawerItems();
  }

  function openWishlistDrawer() {
    renderWishlistDrawerItems();
    DOM.wishlistDrawer.classList.add("active");
    DOM.drawerBackdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeWishlistDrawer() {
    DOM.wishlistDrawer.classList.remove("active");
    DOM.drawerBackdrop.classList.remove("active");
    document.body.style.overflow = "";
  }

  function renderWishlistDrawerItems() {
    if (!DOM.drawerItemsList) return;

    if (state.wishlist.length === 0) {
      DOM.drawerEmptyMsg.style.display = "block";
      DOM.drawerItemsList.innerHTML = "";
      DOM.drawerFooter.style.display = "none";
      return;
    }

    DOM.drawerEmptyMsg.style.display = "none";
    DOM.drawerFooter.style.display = "block";
    DOM.drawerItemsList.innerHTML = "";

    let totalAmount = 0;

    state.wishlist.forEach(id => {
      const prod = ROOH_STORE.getProductById(id);
      if (!prod) return;
      totalAmount += prod.price;

      const item = document.createElement("div");
      item.className = "drawer-item";
      item.innerHTML = `
        <img src="${prod.images[0].url}" alt="${prod.name}" class="drawer-item-img" />
        <div class="drawer-item-details">
          <h4 class="drawer-item-title">${prod.name}</h4>
          <div class="drawer-item-price">${formatPrice(prod.price)}</div>
          <button class="drawer-item-del-btn" data-remove-id="${prod.id}">Remove</button>
        </div>
        <button class="btn btn-sm btn-whatsapp" data-buy-id="${prod.id}">
          Buy Now
        </button>
      `;

      item.querySelector(".drawer-item-del-btn").addEventListener("click", () => {
        toggleWishlist(prod.id);
      });

      item.querySelector("[data-buy-id]").addEventListener("click", () => {
        openWhatsAppForProduct(prod);
      });

      DOM.drawerItemsList.appendChild(item);
    });

    // Total in Drawer Footer
    const totalLabel = document.getElementById("drawerTotalLabel");
    if (totalLabel) {
      totalLabel.textContent = formatPrice(totalAmount);
    }
  }

  function sendAllWishlistToWhatsApp() {
    if (state.wishlist.length === 0) return;
    const items = state.wishlist.map(id => ROOH_STORE.getProductById(id)).filter(Boolean);
    const rawNumber = state.whatsappNumber.replace(/[^0-9]/g, "");

    const lines = [
      `*Wishlist Inquiry from Rooh by Rohini* ✨`,
      ``,
      `Namaste Rohini & Team! 🙏`,
      `I have saved ${items.length} pieces in my wishlist and would love to check availability:`,
      ``
    ];

    items.forEach((p, idx) => {
      lines.push(`${idx + 1}. *${p.name}* (${p.code}) - ${formatPrice(p.price)}`);
    });

    lines.push(``);
    lines.push(`Total Value: ${formatPrice(items.reduce((sum, p) => sum + p.price, 0))}`);
    lines.push(``);
    lines.push(`Could you please confirm if these pieces are ready for dispatch? Thank you!`);

    const url = `https://wa.me/${rawNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank");
  }

  /* ==========================================================================
     WhatsApp Phone Number Customizer
     ========================================================================== */
  function initPhoneCustomizer() {
    if (DOM.phoneSettingBtn && DOM.phoneModal) {
      DOM.phoneSettingBtn.addEventListener("click", () => {
        DOM.phoneInput.value = state.whatsappNumber;
        DOM.phoneModal.classList.add("active");
      });

      DOM.phoneModalClose.addEventListener("click", () => {
        DOM.phoneModal.classList.remove("active");
      });

      DOM.savePhoneBtn.addEventListener("click", () => {
        const val = DOM.phoneInput.value.trim();
        if (val) {
          state.whatsappNumber = val;
          localStorage.setItem("rooh_whatsapp_number", val);
          showToast(`WhatsApp inquiry number set to ${val}`, "📱");
          DOM.phoneModal.classList.remove("active");
        }
      });

      DOM.resetPhoneBtn.addEventListener("click", () => {
        state.whatsappNumber = ROOH_STORE_CONFIG.whatsappNumber;
        localStorage.removeItem("rooh_whatsapp_number");
        DOM.phoneInput.value = ROOH_STORE_CONFIG.whatsappNumber;
        showToast("WhatsApp inquiry number reset to default", "🔄");
        DOM.phoneModal.classList.remove("active");
      });
    }
  }

  /* ==========================================================================
     FAQ Accordion
     ========================================================================== */
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
      const q = item.querySelector(".faq-question");
      if (q) {
        q.addEventListener("click", () => {
          const isOpen = item.classList.contains("active");
          faqItems.forEach(i => i.classList.remove("active"));
          if (!isOpen) {
            item.classList.add("active");
          }
        });
      }
    });
  }

  /* ==========================================================================
     Mobile Navigation Drawer
     ========================================================================== */
  function initMobileNav() {
    if (DOM.mobileMenuBtn && DOM.mobileNavDrawer) {
      DOM.mobileMenuBtn.addEventListener("click", () => {
        DOM.mobileNavDrawer.classList.add("active");
        DOM.drawerBackdrop.classList.add("active");
      });

      if (DOM.mobileDrawerClose) {
        DOM.mobileDrawerClose.addEventListener("click", () => {
          DOM.mobileNavDrawer.classList.remove("active");
          DOM.drawerBackdrop.classList.remove("active");
        });
      }

      DOM.mobileNavDrawer.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
          DOM.mobileNavDrawer.classList.remove("active");
          DOM.drawerBackdrop.classList.remove("active");
        });
      });
    }
  }

  /* ==========================================================================
     Search & Sort Event Listeners
     ========================================================================== */
  function initSearchAndSort() {
    if (DOM.catalogSearchInput) {
      DOM.catalogSearchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        if (DOM.searchClearBtn) {
          DOM.searchClearBtn.style.display = state.searchQuery ? "block" : "none";
        }
        renderProductsCatalog();
      });
    }

    if (DOM.searchClearBtn) {
      DOM.searchClearBtn.addEventListener("click", () => {
        DOM.catalogSearchInput.value = "";
        state.searchQuery = "";
        DOM.searchClearBtn.style.display = "none";
        renderProductsCatalog();
      });
    }

    if (DOM.sortSelect) {
      DOM.sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderProductsCatalog();
      });
    }
  }

  /* ==========================================================================
     Global Event Listeners
     ========================================================================== */
  function initGlobalEvents() {
    // Scroll header background blur
    window.addEventListener("scroll", () => {
      if (DOM.siteHeader) {
        DOM.siteHeader.classList.toggle("scrolled", window.scrollY > 40);
      }
    });

    // Wishlist Drawer Toggles
    if (DOM.wishlistToggleBtn) {
      DOM.wishlistToggleBtn.addEventListener("click", openWishlistDrawer);
    }
    if (DOM.drawerCloseBtn) {
      DOM.drawerCloseBtn.addEventListener("click", closeWishlistDrawer);
    }
    if (DOM.drawerBackdrop) {
      DOM.drawerBackdrop.addEventListener("click", () => {
        closeWishlistDrawer();
        if (DOM.mobileNavDrawer) DOM.mobileNavDrawer.classList.remove("active");
      });
    }
    if (DOM.drawerWhatsappAllBtn) {
      DOM.drawerWhatsappAllBtn.addEventListener("click", sendAllWishlistToWhatsApp);
    }

    // Modal Events
    if (DOM.modalCloseBtn) {
      DOM.modalCloseBtn.addEventListener("click", closeProductModal);
    }
    if (DOM.productModal) {
      DOM.productModal.addEventListener("click", (e) => {
        if (e.target === DOM.productModal) closeProductModal();
      });
    }

    // Modal Slider Arrows
    if (DOM.modalGalleryPrev) {
      DOM.modalGalleryPrev.addEventListener("click", prevModalImage);
    }
    if (DOM.modalGalleryNext) {
      DOM.modalGalleryNext.addEventListener("click", nextModalImage);
    }

    // Modal Actions
    if (DOM.modalWhatsappBtn) {
      DOM.modalWhatsappBtn.addEventListener("click", () => {
        if (state.activeModalProduct) openWhatsAppForProduct(state.activeModalProduct);
      });
    }
    if (DOM.modalWishlistBtn) {
      DOM.modalWishlistBtn.addEventListener("click", () => {
        if (state.activeModalProduct) {
          toggleWishlist(state.activeModalProduct.id);
          updateModalWishlistBtn();
        }
      });
    }
    if (DOM.modalCopyMsgBtn) {
      DOM.modalCopyMsgBtn.addEventListener("click", () => {
        if (state.activeModalProduct) copyProductInquiryMessage(state.activeModalProduct);
      });
    }

    // Keyboard Navigation for Modals
    window.addEventListener("keydown", (e) => {
      if (DOM.productModal && DOM.productModal.classList.contains("active")) {
        if (e.key === "Escape") closeProductModal();
        if (e.key === "ArrowLeft") prevModalImage();
        if (e.key === "ArrowRight") nextModalImage();
      }
    });
  }

  /* ==========================================================================
     Application Initialization
     ========================================================================== */
  function init() {
    initHeroSlider();
    initCategoryTabs();
    initSearchAndSort();
    renderProductsCatalog();
    updateWishlistUI();
    initFaqAccordion();
    initMobileNav();
    initPhoneCustomizer();
    initGlobalEvents();

    console.log("✨ Rooh by Rohini e-commerce boutique loaded successfully.");
  }

  // Run on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
