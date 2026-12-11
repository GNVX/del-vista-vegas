import { createFileRoute } from "@tanstack/react-router";
import { PropertyPage, kitchenHeroUrl } from "../components/property-page";

export const Route = createFileRoute("/v4")({
  head: () => ({
    meta: [
      { title: "The Del Vista Vegas | V4 Architectural Residence" },
      { name: "description", content: "Discover The Del Vista Vegas in an architectural presentation: real listing photography, room-by-room exploration, the original narrated film and private showings with Josh Burns." },
      { property: "og:title", content: "The Del Vista Vegas — V4 Architectural Residence" },
      { property: "og:description", content: "8415 Del Vista Court, Las Vegas. A renovated 4,194-square-foot residence on 0.52 acres, offered at $1,199,990." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(kitchenHeroUrl.startsWith("https://") ? [
        { property: "og:image", content: kitchenHeroUrl },
        { name: "twitter:image", content: kitchenHeroUrl },
      ] : []),
    ],
  }),
  component: V4Page,
});

function V4Page() {
  return <PropertyPage version="v4" />;
}