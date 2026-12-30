import { ArrowRightIcon, ArrowUpRightIcon, MailIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { YellowTurn } from "@/components/cube/yellow-turn";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const moves = [
  "D",
  "R’",
  "L’",
  "D’",
  "B",
  "R2",
  "B’",
  "F",
  "R’",
  "L2",
  "B’",
  "F2",
];

function CardLink({ href, children }: { href: string; children: string }) {
  return (
    <h3 className="text-xl font-bold">
      <Link
        href={href}
        className="outline-none after:absolute after:inset-0 after:rounded-[24px] focus-visible:after:inset-ring-2 focus-visible:after:inset-ring-ring"
      >
        {children}
        {"\u00a0"}
        <ArrowRightIcon className="inline size-5 text-muted-foreground transition group-hover/card:translate-x-1 group-hover/card:text-foreground" />
      </Link>
    </h3>
  );
}

export default function HomePage() {
  return (
    <div className="relative -mt-18 md:-mt-22">
      {/* Hero picture */}
      <div className="hero-picture sticky top-0 h-dvh">
        <picture>
          <source
            media="(max-aspect-ratio: 3/5)"
            srcSet="/images/robot-hero-phone.webp"
          />
          <Image
            src="/images/robot-hero.webp"
            alt=""
            fill
            loading="eager"
            decoding="sync"
            unoptimized
            className="object-cover"
          />
        </picture>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background md:hidden" />
      </div>

      {/* Hero text */}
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

      {/* From scramble to solved */}
      <section className="relative z-10 flex min-h-dvh flex-col rounded-t-3xl border-t bg-background px-6 py-16 md:px-16">
        <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
          From your scramble to solved
        </h2>
        <div className="mt-12 grid flex-1 gap-6 lg:grid-cols-[3fr_2fr]">
          {/* Watch it solve card */}
          <Card className="relative transition-shadow hover:ring-foreground/30 gap-0 rounded-[24px] p-2">
            <div className="relative aspect-4/3 overflow-hidden rounded-[16px] lg:aspect-auto lg:flex-1">
              <Image
                src="/images/robot-solving.webp"
                alt="the robot solving a cube"
                fill
                unoptimized
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-1.5 p-4">
              <CardLink href="/watch-it-solve">Watch it solve</CardLink>
              <p className="text-muted-foreground">
                Every turn plays on a 3D model of the robot. Pause it, step
                through it or speed it up.
              </p>
            </div>
          </Card>

          <div className="flex flex-col gap-6">
            {/* Paint your cube card */}
            <Card className="relative transition-shadow hover:ring-foreground/30 min-h-fit flex-1 flex-row items-center justify-between gap-0 rounded-[24px] p-2">
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <CardLink href="/solve">Paint your cube</CardLink>
                <p className="text-muted-foreground">
                  Pick a colour and drag across the stickers. No cube nearby?
                  Let the site scramble one.
                </p>
              </div>
              <Image
                src="/images/cube-painting.webp"
                alt=""
                width={256}
                height={256}
                className="w-1/2 max-w-64"
              />
            </Card>

            {/* The algorithm card */}
            <Card className="relative transition-shadow hover:ring-foreground/30 min-h-fit flex-1 justify-between gap-6 rounded-[24px] p-2">
              <div
                aria-hidden
                className="flex flex-wrap gap-2 px-4 pt-4 font-mono"
              >
                {moves.map((move, index) => (
                  <span
                    key={index}
                    className={cn(
                      "flex h-9 w-11 items-center justify-center rounded-lg bg-secondary",
                      index === 0 &&
                        "border bg-transparent text-muted-foreground",
                      index === 1 && "bg-primary text-primary-foreground",
                    )}
                  >
                    {move}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-1.5 p-4">
                <CardLink href="/the-algorithm">
                  It works out the moves
                </CardLink>
                <p className="text-muted-foreground">
                  The solver runs in your browser and only uses turns the motors
                  can make.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>
      {/* No motor for yellow */}
      <section className="relative z-10 flex min-h-dvh flex-col justify-center gap-12 bg-background px-6 py-16 md:flex-row md:items-center md:px-16">
        <div className="flex flex-col items-start gap-6 md:flex-1">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
            There’s no motor for yellow
          </h2>
          <p className="max-w-120 text-pretty text-muted-foreground">
            The top has to stay open so the cube can drop in. To turn yellow,
            the robot moves the other five faces instead: thirteen turns for
            one.
          </p>
          <Button asChild variant="outline" className="dark:bg-transparent">
            <Link href="/how-its-built">
              See how it works
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        </div>
        <YellowTurn className="aspect-square w-full max-w-160 md:w-1/2 md:flex-1" />
      </section>
      {/* About me */}
      <section className="relative flex z-10 bg-background px-6 py-16 pb-32 md:px-16">
        <div className="md:flex-1">
          <h2 className="text-3xl font-bold tracking-tight text-balance md:text-5xl">
            About me
          </h2>
        </div>
        <div className="md:flex-1">
          <h3>
            I'm Tian. 5 Face Cube is how I'm learning web development: one
            project that goes from the design of a robot to the solver and the
            site around it.
          </h3>
          <div className="pt-4 gap-2 flex flex-row">
            <Button asChild variant="outline">
              <a href="https://github.com/mintifish">
                GitHub
                <ArrowUpRightIcon data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="mailto:tian.hrovat28@gmail.com">
                Email me
                <MailIcon data-icon="inline-end" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
