import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/homework";

export const Route = createFileRoute("/homework")({
  head: () => ({
    meta: [
      { title: "Домашна работа | БГНаучи" },
      { name: "description", content: "Реши задание от твоя учител с код." },
      { property: "og:title", content: "Домашна работа | БГНаучи" },
      { property: "og:description", content: "Реши задание от твоя учител с код." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

