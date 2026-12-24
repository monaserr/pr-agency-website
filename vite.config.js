import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the built site working from any static folder or sub-path.
export default defineConfig({
  plugins: [react()],
  base: './',
});
