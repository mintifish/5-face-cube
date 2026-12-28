import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    // Pulled up by the height of the menu, so the picture starts behind it.
    <div className="relative -mt-18 md:-mt-22">
      {/* The picture stays still while you scroll, and gets darker. See .hero-picture in globals.css */}
      <div className="hero-picture sticky top-0 h-dvh">
        <Image
          src="/images/robot-hero.webp"
          alt=""
          fill
          loading="eager"
          decoding="sync" // show it together with the text, not a moment later
          // Sent as it is: shrinking it turns the dark background into blocks.
          unoptimized
          className="object-cover"
        />
      </div>

      {/* The text moves up with the page and fades out. See .hero-text in globals.css */}
      <section className="hero-text absolute inset-x-0 top-0 flex h-dvh flex-col justify-end px-6 pb-16 md:px-16">
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <h1 className="text-[15.5vw] leading-[0.9] font-bold tracking-tighter md:text-7xl lg:text-9xl">
            Six faces.
            <br />
            <span className="text-muted-foreground bold">Five motors.</span>
          </h1>
          <Button asChild size="lg">
            <Link href="/solve">
              Solve a cube
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Slides up over the hero */}
      <section className="relative z-10 min-h-dvh rounded-t-3xl border-t bg-background px-6 pt-16 text-center">
        <h2 className="text-3xl font-medium tracking-tight md:text-5xl">
          From your scramble to solved
        </h2>
      </section>
    </div>
  );
}
