import { defineConfig } from "vite";
import path from "path";
import { cloudflare } from "@cloudflare/vite-plugin";
import { redwood } from "rwsdk/vite";
import tailwindcss from "@tailwindcss/vite";
import contentCollections from "@content-collections/vite";

export default defineConfig({
  environments: {
    ssr: {},
  },
  plugins: [
    cloudflare({
      viteEnvironment: { name: "worker" },
    }),
    tailwindcss(),
    redwood(),
    contentCollections(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
