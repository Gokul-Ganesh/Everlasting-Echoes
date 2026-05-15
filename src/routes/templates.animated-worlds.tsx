import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/templates/animated-worlds")({
  component: AnimatedWorldsDemo,
});

function AnimatedWorldsDemo() {
  useEffect(() => {
    window.location.href = "/demos/animated-worlds/index.html";
  }, []);
  return null;
}
