# Rooh by Rohini — Handcrafted Luxury Ethnic Wear

> **"... Where Fashion Meets Soul"**  
> Luxury handcrafted unstitched ethnic suit sets, pure Maheshwari silks, handloom Chanderi, Lucknowi Chikankari tissue, organic linen jamdani, and breathable mul cotton collections by designer **Rohini Bhatia**.

---

## 🌟 Highlights & Key Features

1. **Brand Identity & Official Logo**
   - Official circular seal with golden feather typography extracted directly from original brand assets.
   - High-resolution favicons (`favicon.ico`, `favicon.png`, `apple-touch-icon.png`, 32px, 64px, 192px, 512px).
   - Regal palette of deep velvet wine burgundy (`#4a0e1c`), antique gold (`#c6922b`), warm ivory cream (`#faf7f2`), and emerald accents.

2. **Hero Showcase Slider**
   - Full-width hero carousel featuring flagship pieces:
     * *Premium Georgette Khaddi Edition* (Teal Banarasi, ₹5,200)
     * *Premium Mul Chanderi Rusted Hues* (₹3,895)
     * *Shimmer Tissue Chikankari* (Dusty Mauve, ₹3,100)
     * *Premium Chanderi Tree of Life* (Midnight Royal Blue, ₹3,600)
     * *Maheshwari Silk Bandhani* (Magenta & Orange, ₹3,000)
   - Auto-rotation with pause-on-hover, touch swipe navigation, dot indicators, and quick inquiry buttons.

3. **Complete Products Catalog Engine**
   - Interactive category filtering:
     * All Collections (19 unique handcrafted designs)
     * Maheshwari Silk (6 creations)
     * Khaddi Georgette (1 creation)
     * Chanderi Silk (2 creations)
     * Tissue & Brocade (4 creations)
     * Pure Linen & Jamdani (2 creations)
     * Mul Cotton & Muslin (4 creations)
   - Real-time search across titles, fabrics, colors, product codes (SKUs), and tags.
   - Price sorting (Low to High, High to Low), Ratings, and Alphabetical order.
   - Wishlist toggle with badge count saved to `localStorage`.

4. **Multi-Image Product Slider Modal**
   - Clicking any creation opens a high-definition lightbox slider.
   - Every single product features **multiple distinct views**:
     * Full vertical outfit drape showcase
     * Close-up high-resolution neckline, bodice & embroidery detail
     * Close-up border, dupatta weave, and tassel finish
     * Companion colorway or alternate mannequin angle
   - Keyboard arrow navigation, thumbnail direct jump, and touch swipe.
   - Complete technical specifications: Fabric, color, meterage (2.5m cuts), care instructions, and customer reviews.

5. **Direct WhatsApp "Buy Now" Option**
   - Seamless one-click redirection to WhatsApp (`https://wa.me/<number>?text=...`).
   - Automatically pre-formats an inquiry message containing:
     * Product Title & SKU Code
     * Exact Fabric specifications & Color
     * Price in ₹ (INR)
     * **Direct link to the high-resolution product image** (so WhatsApp unfurls a rich visual preview!)
   - Store managers can customize their phone number on the fly via the "Set Phone #" button in the top bar.

6. **SEO & E-Commerce Standards**
   - Complete semantic HTML5 markup (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
   - Meta title, description, keywords, Open Graph, and Twitter Cards.
   - Schema.org structured data JSON-LD (`Organization`, `WebSite`, `BreadcrumbList`, `Product`).
   - Clean `robots.txt` and `sitemap.xml` with Google Image tags.
   - Fully responsive design matching mobile, tablet, and desktop viewports.

---

## 🚀 How to Run the Website

### Option 1: Direct File Launch (Zero Install)
Simply double-click `index.html` in your file explorer or open it in any web browser:
```
c:\Users\pushp\Documents\newrRooh\index.html
```

### Option 2: Local HTTP Server (Node.js)
Run the built-in server with automatic browser launch:
```bash
npm start
```
Or:
```bash
node scripts/serve.js
```
The store will open at `http://localhost:3000`.

### Option 3: Verification Suite
Run the automated test suite that validates all 19 products, 150+ image paths, HTML DOM hooks, and WhatsApp URL encoders:
```bash
npm run verify
```

---

## 📁 Directory Structure

```
newrRooh/
├── index.html                   # Main luxury boutique e-commerce application
├── favicon.ico                  # Browser favicon icon
├── favicon.png                  # High-res PNG favicon
├── robots.txt                   # Search crawler directives
├── sitemap.xml                  # XML sitemap with Google Image annotations
├── package.json                 # Project configuration & scripts
├── README.md                    # Documentation
├── assets/
│   ├── css/
│   │   └── styles.css           # Responsive luxury stylesheet & design system
│   ├── js/
│   │   └── app.js               # Slider, filter, modal, wishlist & WhatsApp logic
│   ├── data/
│   │   ├── products.js          # Master product catalog data & query engine
│   │   └── products.json        # Exported JSON catalog
│   ├── images/
│   │   ├── rooh-logo.jpg        # Official Rooh by Rohini logo
│   │   ├── favicon-32x32.png    # 32px icon
│   │   ├── icon-64.png          # 64px icon
│   │   ├── apple-touch-icon.png # iOS Apple touch icon
│   │   ├── icon-192.png         # Web manifest icon
│   │   └── icon-512.png         # High-res icon
│   └── products/
│       ├── rooh-*.jpg           # Clean web-optimized product photos (19 items)
│       └── crops/
│           └── *-neckline.jpg   # High-res detail crops for sliders
│           └── *-border.jpg     # High-res dupatta & border crops
└── scripts/
    ├── prepare-assets.ps1       # Asset extraction & cropping script
    ├── generate-sitemap.js      # Dynamic XML sitemap generator
    ├── verify-site.js           # Automated verification test suite
    ├── test-server.js           # HTTP server smoke test
    └── serve.js                 # Local dev server
```

---

## 💬 WhatsApp Customization
To change the WhatsApp phone number to your own business number:
1. Click **"Set Phone #"** in the top announcement bar.
2. Enter your international phone number (e.g. `+91 98765 43210` or `919876543210`).
3. Click **"Save Number"**.
All "Buy Now" and "Inquire" buttons will immediately use this number!
