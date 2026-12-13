import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, type Plugin } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveViteBase(): string {
  const raw = process.env.VITE_BASE_PATH?.trim();
  if (!raw) return './';
  const normalized = raw.replace(/\/+/g, '/');
  return normalized.endsWith('/') ? normalized : `${normalized}/`;
}

function collectFilesRecursively(dir: string, baseDir: string): string[] {
  const results: string[] = [];
  if (!fs.existsSync(dir)) return results;

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursively(fullPath, baseDir));
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, fullPath).split(path.sep).join('/');
      results.push(rel);
    }
  }
  return results;
}

function syntaxisOfflinePrecachePlugin(): Plugin {
  return {
    name: 'syntaxis-offline-precache',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      const swPath = path.join(distDir, 'sw.js');

      // Copy index.html to 404.html so direct visits to subpaths on GitHub Pages still boot Syntaxis
      if (fs.existsSync(indexPath)) {
        fs.copyFileSync(indexPath, path.join(distDir, '404.html'));
      }

      if (!fs.existsSync(swPath)) return;

      const allFiles = collectFilesRecursively(distDir, distDir).sort();
      const coreAssets = new Set<string>(['./', './index.html']);
      const lexiconShards: string[] = [];
      const hash = crypto.createHash('sha256');

      for (const rel of allFiles) {
        // Never precache sw.js, health.json (Kill Switch), 404.html, or dotfiles like .nojekyll
        if (
          rel === 'sw.js' ||
          rel === 'health.json' ||
          rel === '404.html' ||
          rel.startsWith('.') ||
          rel.endsWith('.map')
        ) {
          continue;
        }

        const relUrl = `./${rel}`;
        const content = fs.readFileSync(path.join(distDir, rel));
        hash.update(rel);
        hash.update(content);

        if (rel.startsWith('lexicon-data/defs-') && rel.endsWith('.json')) {
          lexiconShards.push(relUrl);
        } else {
          coreAssets.add(relUrl);
        }
      }

      const version = hash.digest('hex').slice(0, 12);
      const swTemplate = fs.readFileSync(swPath, 'utf8');
      const updatedSw = swTemplate
        .replace("'__SW_CACHE_VERSION__'", JSON.stringify(version))
        .replace('/*__SW_PRECACHE_CORE__*/ []', JSON.stringify(Array.from(coreAssets)))
        .replace('/*__SW_PRECACHE_LEXICON__*/ []', JSON.stringify(lexiconShards));

      fs.writeFileSync(swPath, updatedSw, 'utf8');
      console.log(
        `[offline-precache] Injected ${coreAssets.size} core assets and ${lexiconShards.length} lexicon shards into dist/sw.js (v${version}).`
      );
    },
  };
}

export default defineConfig(() => {
  return {
    base: resolveViteBase(),
    plugins: [react(), tailwindcss(), syntaxisOfflinePrecachePlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },
  };
});
