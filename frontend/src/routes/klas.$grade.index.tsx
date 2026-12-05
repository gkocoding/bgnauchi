import { createFileRoute, notFound } from "@tanstack/react-router";
import Page from "@/bg/pages/grade";

export const Route = createFileRoute("/klas/$grade/")({
  beforeLoad: ({ params }) => {
    if (!["7", "10", "12"].includes(params.grade)) throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Избери предмет | БГНаучи" },
      { name: "description", content: "Тестове по предмети за избрания клас." },
      { property: "og:title", content: "Избери предмет | БГНаучи" },
      { property: "og:description", content: "Тестове по предмети за избрания клас." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GradeRoute,
});
function GradeRoute() {
  const { grade } = Route.useParams();
  return <Page grade={grade} />;
}
