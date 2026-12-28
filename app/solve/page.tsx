import type { Metadata } from "next";
import { CubeScene } from "@/components/cube/cube-scene";
import { PaintPanel } from "@/components/cube/paint-panel";

export const metadata: Metadata = { title: "Solve" };

export default function SolvePage() {
  return (
    <section className="flex flex-1 flex-col gap-8 px-6 pb-6 md:px-16 md:pb-12 lg:flex-row">
      <h1 className="sr-only">Solve a cube</h1>
      <div className="relative min-h-96 flex-1 overflow-hidden rounded-3xl border bg-card">
        <CubeScene />
      </div>
      <PaintPanel />
    </section>
  );
}
