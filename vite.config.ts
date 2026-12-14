import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Dev-server only: lets folder URLs such as /mini-project/, /analog/ and /digital/
 * open the index.html inside public/<folder>/ (the production build and
 * `vite preview` already do this; the dev server would otherwise show the home page).
 */
function publicFolderIndex(): Plugin {
  return {
    name: 'spectrix-public-folder-index',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const raw = req.url || '';
        const [path, query] = raw.split('?');
        if (path.length > 1 && path.endsWith('/') && !path.includes('..')) {
          if (existsSync(join(server.config.publicDir, path, 'index.html'))) {
            req.url = path + 'index.html' + (query ? '?' + query : '');
          }
        }
        next();
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), publicFolderIndex()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
