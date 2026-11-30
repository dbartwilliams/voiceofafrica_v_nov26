import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
    server: {
    port: 7710, // 👈 change this to whatever port you want
  },
})

// production

// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';

// export default defineConfig({
//   plugins: [
//     react({
//       babel: {
//         plugins: [
//           ['@babel/plugin-transform-react-jsx', { runtime: 'automatic' }],
//         ],
//       },
//     }),
//     tailwindcss(),
//   ],
//   build: {
//     outDir: 'dist',
//     emptyOutDir: true,
//     chunkSizeWarningLimit: 1600,
//   },
// });


// export default {
//   server: {
//     proxy: {
//       '/api': {
//         target: 'http://localhost:7700',
//         changeOrigin: true,
//       },
//     },
//   },
// };
