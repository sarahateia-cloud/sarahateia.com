import { createFileRoute } from "@tanstack/react-router";
import { ContentPageView } from "@/components/content-page";
import { FAQ_PAGE } from "@/content/pages";

export const Route = createFileRoute("/faq")({
  component: () => <ContentPageView page={FAQ_PAGE} />,
});
