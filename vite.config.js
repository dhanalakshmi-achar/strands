import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [react()],
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    server: {
      proxy: {
        // Your clean, working Resend template setup
        '/api/resend': {
          target: 'https://resend.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/resend/, ''),
          headers: {
            'Authorization': `Bearer ${env.RESEND_API_KEY}`,
          },
        },
        // 🛠️ REFACTORED GROQ PATHWAY: Keep it simple without config header alterations
        '/groq-api': {
          target: 'https://api.groq.com/openai/v1',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/groq-api/, ''),
        },
      },
    },
  };
});


// // import { defineConfig } from 'vite'
// // import react from '@vitejs/plugin-react'

// // // https://vite.dev/config/
// // export default defineConfig({
// //   plugins: [react()],
// // })
// import { defineConfig, loadEnv } from 'vite';
// import react from '@vitejs/plugin-react';

// export default defineConfig(({ mode }) => {
//   const env = loadEnv(mode, process.cwd(), '');

//   return {
//     plugins: [react()],
//     optimizeDeps: {
//       exclude: ['lucide-react'],
//     },
//     server: {
//       proxy: {
//         '/api/resend': {
//           target: 'https://api.resend.com',
//           changeOrigin: true,
//           rewrite: (path) => path.replace(/^\/api\/resend/, ''),
//           headers: {
//             'Authorization': `Bearer ${env.RESEND_API_KEY}`,
//           },
//         },
//       },
//     },
//   };
// });