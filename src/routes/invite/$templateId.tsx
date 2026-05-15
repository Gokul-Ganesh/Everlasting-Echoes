import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/invite/$templateId")({
  component: InviteViewer,
});

const DEMO_PATHS: Record<string, string> = {
  "cinematic-creator": "/demos/cinematic-creator/index.html",
  "animated-worlds": "/demos/animated-worlds/index.html",
  "video-remix": "/demos/video-remix/index.html",
  "animated-worlds-studio": "/demos/animated-worlds-studio/index.html",
  "cinematic-scenes-studio": "/demos/cinematic-scenes-studio/index.html",
};

function InviteViewer() {
  const { templateId } = Route.useParams();
  const demoPath = DEMO_PATHS[templateId];
  const hash = window.location.hash.slice(1);
  if (!demoPath) return <div className="flex h-screen items-center justify-center"><p className="font-serif text-xl text-red-600">Invitation not found.</p></div>;
  const src = `${demoPath}?paid=1&inviteData=${encodeURIComponent(hash)}`;
  return <div className="h-screen w-full overflow-hidden bg-black"><iframe src={src} className="h-full w-full border-0" title="Wedding Invitation" allow="autoplay" /></div>;
}
