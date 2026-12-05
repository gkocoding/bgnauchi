import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/login";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Вход | БГНаучи" },
      { name: "description", content: "Влез в своя профил в БГНаучи." },
      { property: "og:title", content: "Вход | БГНаучи" },
      { property: "og:description", content: "Влез в своя профил в БГНаучи." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

