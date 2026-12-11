import { createFileRoute } from "@tanstack/react-router";
import { PropertyPage, kitchenHeroUrl } from "../components/property-page";

export const Route = createFileRoute("/v2")({
  head: () => ({
    meta: [
      { title: "The Del Vista Vegas | V2 Residence Tour" },
      { name: "description", content: "Explore the second presentation of The Del Vista Vegas at 8415 Del Vista Court, featuring the original narrated film and real property photography." },
      { property: "og:title", content: "The Del Vista Vegas — V2 Residence Tour" },
      { property: "og:description", content: "Tour this renovated Las Vegas residence with its original narrated film and arrange a private showing with Josh Burns." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: kitchenHeroUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: kitchenHeroUrl },
    ],
  }),
  component: V2Page,
});

function V2Page() {
  return <PropertyPage version="v2" />;
}