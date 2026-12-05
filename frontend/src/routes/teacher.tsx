import { createFileRoute } from "@tanstack/react-router";
import Page from "@/bg/pages/teacher";

export const Route = createFileRoute("/teacher")({
  head: () => ({
    meta: [
      { title: "Учителско табло | БГНаучи" },
      { name: "description", content: "Създавай задания и следи резултатите на класа." },
      { property: "og:title", content: "Учителско табло | БГНаучи" },
      { property: "og:description", content: "Създавай задания и следи резултатите на класа." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

