"use client";

import dynamic from "next/dynamic";

const YellowTurnScene = dynamic(() => import("./yellow-turn-scene"), {
  ssr: false,
});

export function YellowTurn({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="A cube with its yellow top side turning"
      className={className}
    >
      <YellowTurnScene />
    </div>
  );
}
