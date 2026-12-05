import { createFileRoute } from "@tanstack/react-router";
import { DataDeletionPage } from "@/bg/pages/legal";

export const Route = createFileRoute("/data-deletion")({
  head: () => ({
    meta: [
      { title: "Заявка за изтриване на данни | БГНаучи" },
      {
        name: "description",
        content:
          "Поискай изтриване на профила и личните си данни в БГНаучи чрез потвърдения контактен имейл.",
      },
      { property: "og:title", content: "Заявка за изтриване на данни | БГНаучи" },
      {
        property: "og:description",
        content: "Инструкции и работеща връзка за заявка за изтриване на профил.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DataDeletionPage,
});
