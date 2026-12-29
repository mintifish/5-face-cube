"use client";

import dynamic from "next/dynamic";

// The 3D code is big, so it loads after the rest of the page.
const YellowTurnScene = dynamic(() => import("./yellow-turn-scene"), {
  ssr: false,
});

// A 3D cube. Its yellow side makes a quarter turn while you scroll to it.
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
