import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves static files only. Keep the normal Lovable target separate.
const basepath = "/del-vista-vegas";

export default defineConfig({
  nitro: false,
  vite: { base: `${basepath}/` },
  plugins: [{
    name: "github-public-media",
    enforce: "pre",
    transform(code, id) {
      if (!id.endsWith(".asset.json")) return;
      const asset = JSON.parse(code) as { url?: string };
      if (!asset.url?.startsWith("/__l5e/assets-v1/")) return;
      asset.url = `https://del-vista-desert-estate.lovable.app${asset.url}`;
      return { code: JSON.stringify(asset), map: null };
    },
  }],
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