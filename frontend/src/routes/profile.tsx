import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/profile";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Профил | БГНаучи" },
      { name: "description", content: "Твоят напредък, история и слаби теми." },
      { property: "og:title", content: "Профил | БГНаучи" },
      { property: "og:description", content: "Твоят напредък, история и слаби теми." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

