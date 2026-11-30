import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          menu: path.resolve(__dirname, 'menu/index.html'),
          frozen: path.resolve(__dirname, 'frozen-dumplings/index.html'),
          deliveryFaq: path.resolve(__dirname, 'delivery-faq/index.html'),
          about: path.resolve(__dirname, 'about/index.html'),
          notFound: path.resolve(__dirname, '404.html'),
        },
      },
    },
  };
});
