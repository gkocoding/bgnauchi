import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/test";

export const Route = createFileRoute("/test/$id")({
  head: () => ({
    meta: [
      { title: "Изпитен тест | БГНаучи" },
      { name: "description", content: "Реши изпитен тест с моментална проверка и решения." },
      { property: "og:title", content: "Изпитен тест | БГНаучи" },
      { property: "og:description", content: "Реши изпитен тест с моментална проверка и решения." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

