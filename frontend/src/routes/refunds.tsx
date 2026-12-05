import { createFileRoute } from "@tanstack/react-router";
import { RefundPolicyPage } from "@/bg/pages/legal";

export const Route = createFileRoute("/refunds")({
  head: () => ({
    meta: [
      { title: "Възстановяване на средства | БГНаучи" },
      {
        name: "description",
        content:
          "БГНаучи понастоящем не предлага платени услуги и не удържа такси или автоматични плащания.",
      },
      { property: "og:title", content: "Възстановяване на средства | БГНаучи" },
      {
        property: "og:description",
        content: "Ясна политика без скрити такси и автоматично подновяване.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RefundPolicyPage,
});
