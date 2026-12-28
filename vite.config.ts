import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  /* BASE_PATH is the folder the app lives in once online.
     Vercel, its own domain or your computer: "/" (the default). Only a host that puts it in a sub-folder needs "/<folder>/". */
  const env = loadEnv(mode, '.', '');
  return {
    base: env.BASE_PATH || '/',
    plugins: [react()],
    server: { port: 5174 },
  };
});
