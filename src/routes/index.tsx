import { createFileRoute } from "@tanstack/react-router";
import { PropertyPage, kitchenHeroUrl } from "../components/property-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Del Vista Vegas | 8415 Del Vista Ct | $1,199,990" },
      { name: "description", content: "The Del Vista Vegas: renovated 4-bed, 4,194 sq ft residence on a half-acre cul-de-sac lot with piano lounge, wine room, media room, RV parking and workshop." },
      { property: "og:title", content: "The Del Vista Vegas — 8415 Del Vista Ct" },
      { property: "og:description", content: "Explore The Del Vista Vegas, a renovated half-acre residence offered at $1,199,990. Private showings with Josh Burns." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: kitchenHeroUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: kitchenHeroUrl },
    ],
  }),
  component: PropertyPage,
});

