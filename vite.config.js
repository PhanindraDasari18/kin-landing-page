import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  plugins: [react()],
  // GitHub Pages project sites are served from /<repository-name>/.
  base: process.env.GITHUB_PAGES === 'true' ? '/kin-landing-page/' : '/',
  server: { port: 5173 }
});
