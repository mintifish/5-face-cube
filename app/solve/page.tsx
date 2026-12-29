import type { Metadata } from "next";
import { CubePainter } from "@/components/cube/cube-painter";

export const metadata: Metadata = { title: "Solve" };

export default function SolvePage() {
  return (
    <section className="flex flex-1 flex-col gap-6 px-6 pb-6 md:px-16 md:gap-8 md:pb-12 lg:flex-row">
      <h1 className="sr-only">Solve a cube</h1>
      <CubePainter />
    </section>
  );
}
