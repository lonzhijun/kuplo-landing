const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT = __dirname;

const PUBLIC_ROOT_FILES = new Set([
  '/index.html',
  '/styles.css',
  '/site.js',
  '/demo.mjs',
  '/demo-model.mjs',
  '/favicon.svg',
  '/favicon.png',
  '/robots.txt',
  '/sitemap.xml',
]);

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use('/assets', express.static(path.join(ROOT, 'assets'), { maxAge: '7d' }));
app.use('/images', express.static(path.join(ROOT, 'images'), { maxAge: '7d' }));
app.use('/src/assets/images', express.static(path.join(ROOT, 'src', 'assets', 'images'), { maxAge: '7d' }));

app.get('/', (_req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

app.use((req, res, next) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && PUBLIC_ROOT_FILES.has(req.path)) {
    return res.sendFile(path.join(ROOT, req.path.slice(1)));
  }
  return next();
});

app.use((_req, res) => {
  res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Static site server listening on http://${HOST}:${PORT}`);
});
