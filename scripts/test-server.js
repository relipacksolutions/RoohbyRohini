const http = require('http');
const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(rootDir, reqPath);

  if (!fs.existsSync(filePath)) {
    res.statusCode = 404;
    return res.end('Not Found');
  }

  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.ico': 'image/x-icon',
    '.xml': 'application/xml',
    '.txt': 'text/plain'
  };

  res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
  fs.createReadStream(filePath).pipe(res);
});

server.listen(4567, async () => {
  console.log('Test server listening on http://localhost:4567');

  const urlsToTest = [
    '/',
    '/assets/css/styles.css',
    '/assets/js/app.js',
    '/assets/data/products.js',
    '/assets/images/rooh-logo.jpg',
    '/assets/products/rooh-khaddi-teal.jpg',
    '/robots.txt',
    '/sitemap.xml'
  ];

  let okCount = 0;
  for (const u of urlsToTest) {
    await new Promise(resolve => {
      http.get(`http://localhost:4567${u}`, (res) => {
        if (res.statusCode === 200) {
          console.log(`  ✓ GET ${u} -> 200 OK (${res.headers['content-type']})`);
          okCount++;
        } else {
          console.error(`  ✗ GET ${u} -> ${res.statusCode}`);
        }
        resolve();
      });
    });
  }

  server.close(() => {
    console.log(`\nServer test completed: ${okCount}/${urlsToTest.length} endpoints succeeded.`);
    process.exit(okCount === urlsToTest.length ? 0 : 1);
  });
});
