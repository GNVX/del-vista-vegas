import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
  it("keeps V2 available separately from the original page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/v2").at(-1)?.routeId).toBe("/v2");
    expect(router.matchRoutes("/").at(-1)?.routeId).toBe("/");
  });
  it("provides a separate V3 page for the comparison switcher", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/v3").at(-1)?.routeId).toBe("/v3");
  });
  it("keeps all four presentations independently available", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const path of ["/", "/v2", "/v3", "/v4"]) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    }
  });
  it("matches all four designs under the GitHub Pages repository address", () => {
    for (const path of ["/", "/v2", "/v3", "/v4"]) {
      const router = createRouter({
        routeTree,
        basepath: "/del-vista-vegas/",
        history: createMemoryHistory({ initialEntries: [`/del-vista-vegas${path}`] }),
        context: { queryClient: new QueryClient() },
      });
      expect(router.matchRoutes(router.state.location).at(-1)?.routeId).toBe(path);
      expect(router.buildLocation({ to: path }).publicHref).toBe(`/del-vista-vegas${path}`);
    }
  });
});
