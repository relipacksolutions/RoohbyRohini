const fs = require('fs');
const path = require('path');

const appJsPath = path.join(__dirname, '../assets/js/app.js');
let code = fs.readFileSync(appJsPath, 'utf8');

// Replace createProductCardElement
const oldCardTarget = `    card.innerHTML = \`
      <div class="product-media" data-action="quick-view">
        <span class="product-badge">\${product.badge || "Handcrafted"}</span>
        <button class="wishlist-toggle-btn \${isWishlisted ? "active" : ""}" data-action="toggle-wishlist" aria-label="Add to Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="\${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <img src="\${product.images[0].url}" alt="\${product.images[0].alt}" class="product-card-img" loading="lazy" />
        <div class="product-quick-overlay">
          <button class="btn btn-quick-view" data-action="quick-view">
            <span>✨ View All \${product.images.length} Images</span>
          </button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-category-row">
          <span class="product-category">\${product.category}</span>
          <span class="product-rating">
            <span class="star">★</span> \${product.rating} (\${product.reviewsCount})
          </span>
        </div>
        <h3 class="product-title" data-action="quick-view">\${product.name}</h3>
        <p class="product-tagline">\${product.tagline}</p>
        <div class="product-fabric-meta">
          <span>🧵 \${product.fabric.split(" ")[0]} \${product.fabric.split(" ")[1] || ""}</span>
          <span>📐 \${product.pieces.includes("3") ? "3 Piece" : "2 Piece"}</span>
        </div>
        <div class="product-price-row">
          <span class="product-price">\${formatPrice(product.price)}</span>
          <span class="product-mrp">\${formatPrice(product.mrp)}</span>
          <span class="product-save">\${discountPercent}% Off</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-whatsapp btn-card-whatsapp" data-action="buy-whatsapp">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.587 1.954.918 3.125.918 3.181 0 5.768-2.586 5.768-5.766.001-3.182-2.585-5.768-5.768-5.768zm0-2c4.281 0 7.768 3.486 7.768 7.768 0 4.281-3.487 7.767-7.768 7.767-1.373 0-2.656-.37-3.791-1.019l-4.24 1.114 1.135-4.148c-.732-1.189-1.164-2.55-1.164-3.714 0-4.282 3.486-7.768 7.768-7.768z"/></svg>
            Buy Now on WhatsApp
          </button>
        </div>
      </div>
    \`;`;

const newCardReplacement = `    card.innerHTML = \`
      <div class="product-media" data-action="quick-view">
        <span class="product-badge">\${product.badge || "Handcrafted"}</span>
        <button class="wishlist-toggle-btn \${isWishlisted ? "active" : ""}" data-action="toggle-wishlist" aria-label="Add to Wishlist">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="\${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
        <img src="\${product.images[0].url}" alt="\${product.images[0].alt}" class="product-card-img" loading="lazy" />
      </div>
      <div class="product-info">
        <div class="swatch-dot-row">
          <span class="swatch-dot active" title="\${product.color}"></span>
          <span class="swatch-dot" style="background: #cacacb;" title="Natural Handloom Silk"></span>
          <span class="swatch-dot" style="background: #39393b;" title="Zari Border Accent"></span>
          <span class="swatch-count">\${product.images.length} Views</span>
        </div>
        <h3 class="product-title" data-action="quick-view">\${product.name}</h3>
        <p class="product-subtitle">\${product.category} · \${product.pieces.includes("3") ? "3 Piece Set" : "2 Piece Set"}</p>
        <div class="product-price-row">
          <span class="product-price">\${formatPrice(product.price)}</span>
          <span class="product-mrp">\${formatPrice(product.mrp)}</span>
          <span class="badge-sale-text">\${discountPercent}% off</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary btn-card-whatsapp" data-action="buy-whatsapp">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.587 1.954.918 3.125.918 3.181 0 5.768-2.586 5.768-5.768.001-3.182-2.585-5.768-5.768-5.768zm0-2c4.281 0 7.768 3.486 7.768 7.768 0 4.281-3.487 7.767-7.768 7.767-1.373 0-2.656-.37-3.791-1.019l-4.24 1.114 1.135-4.148c-.732-1.189-1.164-2.55-1.164-3.714 0-4.282 3.486-7.768 7.768-7.768z"/></svg>
            Buy on WhatsApp
          </button>
        </div>
      </div>
    \`;`;

if (code.includes(oldCardTarget)) {
  code = code.replace(oldCardTarget, newCardReplacement);
  console.log('Product card replaced successfully!');
} else {
  console.error('Target not found in code');
}

// Add touch swipe support for Mobile Devices
const touchSwipeCode = `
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
`;

if (!code.includes('touchStartX')) {
  code = code.replace('startHeroAutoPlay();', 'startHeroAutoPlay();' + touchSwipeCode);
  console.log('Touch swipe code added successfully!');
}

fs.writeFileSync(appJsPath, code, 'utf8');
console.log('app.js updated successfully!');
