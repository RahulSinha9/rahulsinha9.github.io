import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const envBase = (
  globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
  }
).process?.env?.VITE_BASE_PATH;

// For user GitHub Pages repo (rahulsinha9.github.io), base is '/'.
// If deploying to a project repo (e.g. /portfolio/), set VITE_BASE_PATH='/portfolio/'.
export default defineConfig({
  base: envBase || '/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
