import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // En local (development) la raíz es '/', en producción (build) es '/REACT2026/'
  base: mode === 'development' ? '/' : '/REACT2026/',
}));



