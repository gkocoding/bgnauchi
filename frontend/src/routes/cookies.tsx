import { createFileRoute } from "@tanstack/react-router";
import { CookiePolicyPage } from "@/bg/pages/legal";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Политика за бисквитки | БГНаучи" },
      {
        name: "description",
        content:
          "Как БГНаучи използва необходими настройки и статистика и как да промениш съгласието си.",
      },
      { property: "og:title", content: "Политика за бисквитки | БГНаучи" },
      {
        property: "og:description",
        content: "Необходими функции, аналитика, срокове и настройки за съгласие.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CookiePolicyPage,
});
