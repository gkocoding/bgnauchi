import { createFileRoute } from "@tanstack/react-router";
import { TermsPage } from "@/bg/pages/legal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Общи условия | БГНаучи" },
      {
        name: "description",
        content:
          "Правила за използване на профила, учебното съдържание и безплатните услуги на БГНаучи.",
      },
      { property: "og:title", content: "Общи условия | БГНаучи" },
      {
        property: "og:description",
        content: "Правила за профили, възраст, съдържание и използване на БГНаучи.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});
