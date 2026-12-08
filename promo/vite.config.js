import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { createReadStream, cpSync, existsSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';

// Herní stránky (pravidla, Print & Play) leží v ../game.
// V dev režimu je servírujeme pod /hra/, při buildu je zkopírujeme do dist/hra/.
const GAME_DIR = resolve(__dirname, '..', 'game');
const GAME_FILES = ['pravidla.html', 'print-and-play.html', 'fonty.html', 'styles.css', 'texty.js', 'cookies.js', 'img'];
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.txt': 'text/plain; charset=utf-8' };

function gamePages() {
  return {
    name: 'vladni-zmocnenec-game-pages',
    configureServer(server) {
      server.middlewares.use('/hra', (req, res, next) => {
        let path = decodeURIComponent(req.url.split('?')[0]);
        // herní stránky nemají vlastní úvod – jediná úvodní stránka je promo (stejně jako v deploy/nginx.conf)
        if (path === '/' || path === '') { res.statusCode = 302; res.setHeader('Location', '/'); return res.end(); }
        const file = join(GAME_DIR, path);
        if (!file.startsWith(GAME_DIR) || !GAME_FILES.includes(path.split('/')[1]) || !existsSync(file) || !statSync(file).isFile()) return next();
        res.setHeader('Content-Type', MIME[extname(file)] || 'application/octet-stream');
        createReadStream(file).pipe(res);
      });
    },
    closeBundle() {
      for (const f of GAME_FILES) cpSync(join(GAME_DIR, f), resolve(__dirname, 'dist/hra', f), { recursive: true });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [tailwindcss(), gamePages()],
  server: { port: 5174, strictPort: true },
});
