import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = path => fileURLToPath(new URL(path, import.meta.url));

// Keep in sync with "paths" in tsconfig.json.
const folders = ['components', 'const', 'images', 'pages', 'style', 'utils'];

// Gives every day its own HTML file, so direct links work on static hosting
// and unknown addresses still return a real 404.
const staticRoutes = () => ({
  name: 'static-routes',
  apply: 'build',
  closeBundle() {
    copyFileSync(root('./dist/index.html'), root('./dist/404.html'));
    readdirSync(root('./src/components/days'))
      .filter(file => /^day\d+\.tsx$/.test(file))
      .forEach(file => {
        const dir = root(`./dist/days/${file.replace('.tsx', '')}`);
        mkdirSync(dir, { recursive: true });
        copyFileSync(root('./dist/index.html'), `${dir}/index.html`);
      });
  },
});

export default defineConfig({
  plugins: [react(), staticRoutes()],
  resolve: {
    alias: Object.fromEntries(
      folders.map(name => [`@${name}`, root(`./src/${name}`)])
    ),
  },
  server: { port: 8000 },
});
