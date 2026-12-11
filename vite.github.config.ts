import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves static files only. Keep the normal Lovable target separate.
const basepath = "/del-vista-vegas";

export default defineConfig({
  nitro: false,
  vite: { base: `${basepath}/` },
  tanstackStart: {
    server: { entry: "server" },
    router: { basepath },
    pages: ["/", "/v2", "/v3", "/v4"].map((path) => ({
      path: `${basepath}${path}`,
      prerender: { outputPath: path, autoSubfolderIndex: true },
    })),
    prerender: {
      enabled: true,
      autoStaticPathsDiscovery: false,
      crawlLinks: false,
      failOnError: true,
      concurrency: 1,
    },
  },
});