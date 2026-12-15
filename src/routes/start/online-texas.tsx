import { createFileRoute } from "@tanstack/react-router";
import { AdLandingView } from "@/components/ad-landing";
import { AD_LANDING_PAGES } from "@/content/ad-landing";

const page = AD_LANDING_PAGES.find((p) => p.path === "start/online-texas")!;

export const Route = createFileRoute("/start/online-texas")({
  component: () => <AdLandingView page={page} />,
});
