import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicyPage } from "@/bg/pages/legal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Политика за поверителност | БГНаучи" },
      {
        name: "description",
        content:
          "Как БГНаучи използва и защитава личните данни и как да поискаш достъп или изтриване.",
      },
      { property: "og:title", content: "Политика за поверителност | БГНаучи" },
      {
        property: "og:description",
        content: "Данни, деца, външни доставчици и права на потребителите в БГНаучи.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});
