import type { Metadata } from "next";

export const metadata: Metadata = { title: "How it’s built" };

export default function HowItsBuiltPage() {
  return (
    <section className="px-6 pt-16 md:px-16">
      <h1 className="max-w-2xl text-4xl font-medium tracking-tighter text-balance md:text-7xl">
        Five motors, four arms, one lever
      </h1>
    </section>
  );
}
