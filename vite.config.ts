// Konfigurasi Vite untuk membangun aplikasi React NOVA CBT
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Folder output hasil build yang akan di-deploy ke Firebase Hosting
    outDir: 'dist',
    sourcemap: false,
  },
});
