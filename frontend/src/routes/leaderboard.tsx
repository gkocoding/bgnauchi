import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/leaderboard";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Класация | БГНаучи" },
      { name: "description", content: "Най-добрите ученици по точки." },
      { property: "og:title", content: "Класация | БГНаучи" },
      { property: "og:description", content: "Най-добрите ученици по точки." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

