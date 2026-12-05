import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Подготовка за НВО и ДЗИ | БГНаучи" },
      { name: "description", content: "Реши тест, разбери грешките и влез с висок бал. Тестове за 7., 10. и 12. клас." },
      { property: "og:title", content: "Подготовка за НВО и ДЗИ | БГНаучи" },
      { property: "og:description", content: "Реши тест, разбери грешките и влез с висок бал. Тестове за 7., 10. и 12. клас." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

