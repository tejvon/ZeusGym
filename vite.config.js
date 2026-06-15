import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If you deploy to https://<username>.github.io/<repo>/ (no custom domain),
// change base to '/<repo>/'. With a custom domain (CNAME below) keep it as '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
});
