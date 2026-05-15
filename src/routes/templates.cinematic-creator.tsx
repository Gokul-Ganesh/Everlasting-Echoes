import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/templates/cinematic-creator")({
  component: CinematicCreatorDemo,
});

function CinematicCreatorDemo() {
  useEffect(() => {
    window.location.href = "/demos/cinematic-creator/index.html";
  }, []);
  return null;
}
