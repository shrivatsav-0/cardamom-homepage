// @ts-check
import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Integration to sync assets from root assets/ to public/ and src/assets/
 */
function syncAssetsIntegration() {
  return {
    name: 'sync-assets-integration',
    hooks: {
      'astro:config:setup': () => {
        const rootAssets = path.resolve('assets');
        if (!fs.existsSync(rootAssets)) return;

        const publicDir = path.resolve('public');
        const srcAssetsDir = path.resolve('src/assets');
        fs.mkdirSync(publicDir, { recursive: true });
        fs.mkdirSync(srcAssetsDir, { recursive: true });

        // Copy root files
        const entries = fs.readdirSync(rootAssets, { withFileTypes: true });
        for (const entry of entries) {
          const src = path.join(rootAssets, entry.name);
          if (entry.isFile()) {
            fs.copyFileSync(src, path.join(publicDir, entry.name));
            fs.copyFileSync(src, path.join(srcAssetsDir, entry.name));

            // If entry is a logo, also copy as standard logo.ext
            const lower = entry.name.toLowerCase();
            if (lower.startsWith('logo') || lower.includes('cardamom-icon')) {
              const ext = path.extname(entry.name);
              fs.copyFileSync(src, path.join(publicDir, `logo${ext}`));
              fs.copyFileSync(src, path.join(srcAssetsDir, `logo${ext}`));
            }
          } else if (entry.isDirectory() && entry.name === 'Screenshots') {
            const pubScreenshots = path.join(publicDir, 'screenshots');
            const srcScreenshots = path.join(srcAssetsDir, 'screenshots');
            fs.mkdirSync(pubScreenshots, { recursive: true });
            fs.mkdirSync(srcScreenshots, { recursive: true });

            const screenFiles = fs.readdirSync(src);
            for (const sf of screenFiles) {
              const sfp = path.join(src, sf);
              fs.copyFileSync(sfp, path.join(pubScreenshots, sf));
              fs.copyFileSync(sfp, path.join(srcScreenshots, sf));
            }
          }
        }
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://cardamom.app',
  compressHTML: true,
  integrations: [syncAssetsIntegration()],
});
