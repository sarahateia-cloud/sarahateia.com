import { createFileRoute } from "@tanstack/react-router";
import { AdLandingView } from "@/components/ad-landing";
import { AD_LANDING_PAGES } from "@/content/ad-landing";

const page = AD_LANDING_PAGES.find((p) => p.path === "start/private-counseling")!;

export const Route = createFileRoute("/start/private-counseling")({
  component: () => <AdLandingView page={page} />,
});
