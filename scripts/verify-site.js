const fs = require('fs');
const path = require('path');
const { PRODUCTS, ROOH_STORE_CONFIG, ROOH_STORE } = require('../assets/data/products.js');

const rootDir = path.join(__dirname, '..');
let errors = 0;
let passed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ ${message}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    errors++;
  }
}

console.log('=== 1. Checking Product Images on Disk ===');
PRODUCTS.forEach(p => {
  assert(p.images && p.images.length >= 1, `${p.name} has at least 1 image (found ${p.images?.length})`);
  p.images.forEach(img => {
    const fullPath = path.join(rootDir, img.url);
    assert(fs.existsSync(fullPath), `Image exists: ${img.url}`);
  });
});

console.log('\n=== 2. Checking Essential Brand Assets ===');
const essentialAssets = [
  'assets/images/rooh-logo.jpg',
  'assets/images/favicon-32x32.png',
  'assets/images/icon-64.png',
  'assets/images/apple-touch-icon.png',
  'favicon.png',
  'favicon.ico',
  'index.html',
  'assets/css/styles.css',
  'assets/js/app.js',
  'assets/data/products.js',
  'assets/data/products.json',
  'robots.txt',
  'sitemap.xml'
];

essentialAssets.forEach(f => {
  assert(fs.existsSync(path.join(rootDir, f)), `File exists: ${f}`);
});

console.log('\n=== 3. Checking HTML & DOM Elements ===');
const htmlContent = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const requiredIds = [
  'siteHeader',
  'heroSlider',
  'heroSliderPrev',
  'heroSliderNext',
  'heroSliderDots',
  'categoryTabs',
  'catalogSearchInput',
  'searchClearBtn',
  'sortSelect',
  'catalogCountBadge',
  'productsGrid',
  'catalogEmpty',
  'productModal',
  'modalCloseBtn',
  'modalMainImg',
  'modalGalleryBadge',
  'modalGalleryCounter',
  'modalGalleryPrev',
  'modalGalleryNext',
  'modalThumbsRow',
  'modalSku',
  'modalTitle',
  'modalPrice',
  'modalMrp',
  'modalSavings',
  'modalFabric',
  'modalColor',
  'modalPieces',
  'modalDimensions',
  'modalDescription',
  'modalHighlights',
  'modalWhatsappBtn',
  'modalWishlistBtn',
  'modalCopyMsgBtn',
  'wishlistDrawer',
  'drawerBackdrop',
  'drawerCloseBtn',
  'drawerItemsList',
  'drawerEmptyMsg',
  'drawerFooter',
  'drawerWhatsappAllBtn',
  'toastContainer',
  'phoneSettingBtn',
  'phoneModal',
  'phoneInput',
  'savePhoneBtn',
  'resetPhoneBtn'
];

requiredIds.forEach(id => {
  assert(htmlContent.includes(`id="${id}"`), `HTML contains element with id="${id}"`);
});

console.log('\n=== 4. Testing WhatsApp Inquiry URL Generator ===');
const sampleProduct = PRODUCTS.find((p) => p.code === "ROOH-KG-5200");
const sampleUrl = ROOH_STORE.generateWhatsAppInquiryUrl(sampleProduct, 'https://roohbyrohini.com');
assert(sampleUrl.startsWith('https://wa.me/'), `WhatsApp URL uses https://wa.me/ protocol`);
assert(sampleUrl.includes('ROOH-KG-5200'), `WhatsApp URL encodes product code`);
assert(sampleUrl.includes('5%2C200') || sampleUrl.includes('5200'), `WhatsApp URL encodes price`);
assert(sampleUrl.includes('assets%2Fproducts') || sampleUrl.includes('assets/products') || sampleUrl.includes('rooh-khaddi-teal'), `WhatsApp URL encodes image URL link`);

console.log('\n=== 5. Checking SEO Meta Tags in HTML ===');
assert(htmlContent.includes('<title>Rooh by Rohini'), 'Contains SEO title');
assert(htmlContent.includes('name="description"'), 'Contains SEO description meta tag');
assert(htmlContent.includes('name="keywords"'), 'Contains SEO keywords meta tag');
assert(htmlContent.includes('rel="canonical"'), 'Contains canonical link');
assert(htmlContent.includes('property="og:image"'), 'Contains Open Graph image');
assert(htmlContent.includes('application/ld+json'), 'Contains Schema.org structured data JSON-LD');

console.log(`\n========================================`);
console.log(`Total Passed: ${passed} | Errors: ${errors}`);
console.log(`========================================`);

if (errors > 0) {
  process.exit(1);
} else {
  console.log('ALL VERIFICATION CHECKS PASSED PERFECTLY! ✨');
}
