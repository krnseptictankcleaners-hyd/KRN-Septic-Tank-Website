import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it.each([
    ["/", "/"],
    ["/about", "/about"],
    ["/services", "/services"],
    ["/service-areas", "/service-areas"],
    ["/blog", "/blog"],
    ["/blog/what-to-expect-from-septic-tank-cleaning", "/blog/$slug"],
    ["/blog/preparing-and-requesting-septic-tank-emptying", "/blog/$slug"],
    ["/contact", "/contact"],
  ])("matches %s to route %s instead of falling back to not found", (pathname, expectedRouteId) => {
    const matches = router.matchRoutes(pathname);
    const leaf = matches.at(-1);

    expect(leaf?.routeId).not.toBe(rootRouteId);
    expect(leaf?.routeId).toBe(expectedRouteId);
  });
});
