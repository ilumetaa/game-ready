import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const GameApp = lazy(() => import("../game/GameApp"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SMASHDOWN — Voxel Demolition" },
      { name: "description", content: "SMASHDOWN: a voxel demolition game with weapons, gear and multiplayer." },
      { property: "og:title", content: "SMASHDOWN — Voxel Demolition" },
      { property: "og:description", content: "A voxel demolition game with weapons, gear and multiplayer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ClientOnly fallback={<div className="fixed inset-0 bg-[#0b0c11]" />}>
      <Suspense fallback={<div className="fixed inset-0 bg-[#0b0c11]" />}>
        <GameApp />
      </Suspense>
    </ClientOnly>
  );
}
