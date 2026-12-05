import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/register";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Регистрация | БГНаучи" },
      { name: "description", content: "Създай безплатен профил за подготовка за НВО и ДЗИ." },
      { property: "og:title", content: "Регистрация | БГНаучи" },
      { property: "og:description", content: "Създай безплатен профил за подготовка за НВО и ДЗИ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

