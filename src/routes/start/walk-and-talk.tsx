import { createFileRoute } from "@tanstack/react-router";
import { AdLandingView } from "@/components/ad-landing";
import { AD_LANDING_PAGES } from "@/content/ad-landing";

const page = AD_LANDING_PAGES.find((p) => p.path === "start/walk-and-talk")!;

export const Route = createFileRoute("/start/walk-and-talk")({
  component: () => <AdLandingView page={page} />,
});
