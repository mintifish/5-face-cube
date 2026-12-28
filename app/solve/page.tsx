import type { Metadata } from "next";
import { CubeScene } from "@/components/cube/cube-scene";

export const metadata: Metadata = { title: "Solve" };

export default function SolvePage() {
  return (
    <section className="flex flex-1 px-6 pb-6 md:px-16 md:pb-12">
      <h1 className="sr-only">Solve a cube</h1>
      <div className="relative min-h-96 flex-1 overflow-hidden rounded-3xl border bg-card">
        <CubeScene />
      </div>
    </section>
  );
}
