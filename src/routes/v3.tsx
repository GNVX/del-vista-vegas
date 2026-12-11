import { createFileRoute } from "@tanstack/react-router";
import { PropertyPage, kitchenHeroUrl } from "../components/property-page";

export const Route = createFileRoute("/v3")({
  head: () => ({
    meta: [
      { title: "The Del Vista Vegas | V3 Editorial Residence Tour" },
      { name: "description", content: "An editorial presentation of The Del Vista Vegas, with real property photography, a room-by-room tour and the original narrated film." },
      { property: "og:title", content: "The Del Vista Vegas — V3 Editorial Tour" },
      { property: "og:description", content: "Explore this renovated Las Vegas residence and arrange a private showing with Josh Burns." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(kitchenHeroUrl.startsWith("https://") ? [
        { property: "og:image", content: kitchenHeroUrl },
        { name: "twitter:image", content: kitchenHeroUrl },
      ] : []),
    ],
  }),
  component: V3Page,
});

function V3Page() {
  return <PropertyPage version="v3" />;
}