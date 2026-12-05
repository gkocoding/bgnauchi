import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/calculator";

export const Route = createFileRoute("/calculator")({
  head: () => ({
    meta: [
      { title: "Калкулатор Бал | БГНаучи" },
      { name: "description", content: "Изчисли бала си за прием след 7. клас." },
      { property: "og:title", content: "Калкулатор Бал | БГНаучи" },
      { property: "og:description", content: "Изчисли бала си за прием след 7. клас." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

