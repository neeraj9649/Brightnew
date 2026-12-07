import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const target = env.VITE_PUBLIC_API_URL || env.VITE_TOURS_API_URL || "https://bp.nsiif.in";
  return {
    server: {
      proxy: {
        "/public/tour-enquiries": {
          target,
          changeOrigin: true,
          configure(proxy) {
            proxy.on("proxyRes", (response) => {
              const cookies = response.headers["set-cookie"];
              if (cookies) response.headers["set-cookie"] = cookies.map((cookie) => cookie.replace(/;\s*secure\b/gi, ""));
            });
          },
        },
      },
    },
    plugins: [react(), tailwindcss()],
    build: {
      outDir: "dist",
      emptyOutDir: true,
      minify: "terser",
      terserOptions: { compress: { drop_console: true } },
      rollupOptions: {
        output: {
          entryFileNames: "js/[name]-[hash].js",
          chunkFileNames: "js/[name]-[hash].js",
          assetFileNames: (assetInfo) =>
            assetInfo.name?.endsWith(".css")
              ? "css/[name]-[hash][extname]"
              : "assets/[name]-[hash][extname]",
        },
      },
    },
    test: {
      environment: "jsdom",
      setupFiles: "./src/setupTests.ts",
    },
  };
});
