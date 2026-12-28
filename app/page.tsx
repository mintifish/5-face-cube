import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="flex flex-col items-center gap-6 px-6 pt-6 text-center">
      <h1 className="text-4xl font-medium tracking-tighter text-balance md:text-7xl">
        A robot that solves your cube
      </h1>
      <Button asChild size="lg">
        <Link href="/solve">
          Solve a cube
          <ArrowRightIcon data-icon="inline-end" />
        </Link>
      </Button>
    </section>
  );
}
