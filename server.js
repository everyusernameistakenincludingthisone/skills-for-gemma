import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  next();
});

// Block access to Node.js runtime files while keeping static site assets accessible
app.use((req, res, next) => {
  const blocked = ['/package.json', '/package-lock.json', '/server.js'];
  if (blocked.includes(req.path) || req.path.startsWith('/node_modules') || req.path.startsWith('/.git')) {
    return res.status(404).send('Not found');
  }
  next();
});

// Serve raw markdown files as plain text (matching .nojekyll GitHub Pages behavior)
app.get(/\.md$/i, (req, res, next) => {
  const safePath = path.normalize(req.path).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(__dirname, safePath);
  if (!filePath.startsWith(__dirname)) {
    return res.status(403).send('Forbidden');
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=60');
    return res.sendFile(filePath);
  }
  next();
});

app.use(express.static(__dirname, { dotfiles: 'allow', maxAge: '60s' }));

app.listen(PORT, HOST, () => {
  console.log(`Gemma Skills static server listening on http://${HOST}:${PORT}`);
});
