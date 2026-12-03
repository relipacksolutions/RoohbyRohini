const { PRODUCTS, ROOH_STORE_CONFIG } = require('../assets/data/products.js');
const fs = require('fs');
const path = require('path');

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
xml += '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n';

// Homepage
xml += '  <url>\n';
xml += '    <loc>https://roohbyrohini.com/</loc>\n';
xml += '    <changefreq>daily</changefreq>\n';
xml += '    <priority>1.0</priority>\n';
xml += '    <image:image>\n';
xml += '      <image:loc>https://roohbyrohini.com/assets/images/rooh-logo.jpg</image:loc>\n';
xml += '      <image:title>Rooh by Rohini Logo</image:title>\n';
xml += '      <image:caption>Rooh by Rohini - Where Fashion Meets Soul</image:caption>\n';
xml += '    </image:image>\n';
xml += '  </url>\n';

// Products
PRODUCTS.forEach(p => {
  xml += '  <url>\n';
  xml += '    <loc>https://roohbyrohini.com/#product-' + p.id + '</loc>\n';
  xml += '    <changefreq>weekly</changefreq>\n';
  xml += '    <priority>0.85</priority>\n';
  p.images.forEach(img => {
    const cleanTitle = (img.title || p.name).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const cleanCaption = (p.tagline || p.name).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    xml += '    <image:image>\n';
    xml += '      <image:loc>https://roohbyrohini.com/' + img.url + '</image:loc>\n';
    xml += '      <image:title>' + cleanTitle + '</image:title>\n';
    xml += '      <image:caption>' + cleanCaption + '</image:caption>\n';
    xml += '    </image:image>\n';
  });
  xml += '  </url>\n';
});

xml += '</urlset>\n';

fs.writeFileSync(path.join(__dirname, '../sitemap.xml'), xml, 'utf8');
console.log('sitemap.xml successfully generated with ' + PRODUCTS.length + ' products.');
