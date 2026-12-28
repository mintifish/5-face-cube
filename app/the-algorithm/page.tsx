import type { Metadata } from "next";

export const metadata: Metadata = { title: "The algorithm" };

export default function AlgorithmPage() {
  return (
    <section className="px-6 pt-16 md:px-16">
      <h1 className="max-w-2xl text-4xl font-medium tracking-tighter text-balance md:text-7xl">
        How do you turn a face you can’t touch?
      </h1>
    </section>
  );
}
