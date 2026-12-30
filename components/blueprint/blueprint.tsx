"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

const BlueprintScene = dynamic(() => import("./blueprint-scene"), {
  ssr: false,
});

const labels = [
  { text: "Base", left: "17.6%", top: "12.5%" },
  { text: "Deck", left: "41.2%", top: "12.5%" },
  { text: "Lever ring", left: "64.7%", top: "12.5%" },
  { text: "Arm ×4", left: "82.6%", top: "12.5%" },
  { text: "Servo ×5", left: "29.2%", top: "69%" },
  { text: "Coupler ×5, horn ×5", left: "66.6%", top: "72%" },
  { text: "Servo driver", left: "81%", top: "72%" },
  { text: "ESP32", left: "90.6%", top: "72%" },
  { text: "Screws, washers and nuts", left: "50.4%", top: "87%" },
];

export function Blueprint() {
  const [ready, setReady] = useState(false);
  const handleReady = useCallback(() => setReady(true), []);

  return (
    <section className="blueprint h-[350dvh] px-6 md:px-16">
      <div className="sticky top-0 flex h-dvh items-center justify-center">
        <div className="@container relative aspect-8/5 w-full max-w-[calc((100dvh-5rem)*1.6)] overflow-hidden rounded-xl bg-blueprint md:rounded-3xl">
          {/* Drawing */}
          <Image
            src="/images/blueprint-lines.webp"
            alt="a drawing of every part of the robot"
            fill
            unoptimized
            className={cn(ready && "opacity-0")}
          />

          {/* 3D parts */}
          <BlueprintScene onReady={handleReady} />

          {/* Labels */}
          <div className="blueprint-labels">
            {labels.map(({ text, left, top }) => (
              <span
                key={text}
                className="absolute hidden -translate-1/2 font-mono text-[1.1cqw] whitespace-nowrap md:block"
                style={{ left, top }}
              >
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
