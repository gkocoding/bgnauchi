import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/duel";

export const Route = createFileRoute("/duel")({
  head: () => ({
    meta: [
      { title: "1v1 Дуел | БГНаучи" },
      { name: "description", content: "Състезавай се с приятел в реално време." },
      { property: "og:title", content: "1v1 Дуел | БГНаучи" },
      { property: "og:description", content: "Състезавай се с приятел в реално време." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

