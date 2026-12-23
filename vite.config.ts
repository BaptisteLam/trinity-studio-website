import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    minify: isSsrBuild ? false : "esbuild",
    chunkSizeWarningLimit: 1000,
    // ⚠ NE PAS ré-introduire de `manualChunks` qui isole React dans un chunk
    // séparé : de nombreuses libs vendor (Radix, react-helmet, react-router, …)
    // appellent React.createContext au niveau top-level du module. Si elles
    // sont chargées dans un chunk distinct du chunk React, l'ordre d'exécution
    // n'est pas garanti et on obtient `S.createContext is undefined` →
    // écran blanc en production. Laisser Rollup gérer le splitting automatique.
  },
  ssr: {
    // Output ESM so prerender-routes.mjs (ESM) can import it with dynamic import()
    format: 'esm',
    // Keep @tanstack/react-query and zustand bundled (they need React context)
    noExternal: ['@tanstack/react-query', 'zustand'],
  },
}));
