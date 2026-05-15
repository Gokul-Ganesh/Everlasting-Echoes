import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/templates/video-remix")({
  component: VideoRemixDemo,
});

function VideoRemixDemo() {
  useEffect(() => {
    window.location.href = "/demos/video-remix/index.html";
  }, []);
  return null;
}
