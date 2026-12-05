import { createFileRoute, notFound } from "@tanstack/react-router";
import Page from "@/bg/pages/subject";

export const Route = createFileRoute("/klas/$grade/$subject")({
  beforeLoad: ({ params }) => {
    if (!["7", "10", "12"].includes(params.grade)) throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Тестове | БГНаучи" },
      { name: "description", content: "Изпитни тестове по предмет." },
      { property: "og:title", content: "Тестове | БГНаучи" },
      { property: "og:description", content: "Изпитни тестове по предмет." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubjectRoute,
});
function SubjectRoute() {
  const { grade, subject } = Route.useParams();
  return <Page grade={grade} subject={subject} />;
}
