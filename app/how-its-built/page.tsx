import type { Metadata } from "next";
import Image from "next/image";
import { Blueprint } from "@/components/blueprint/blueprint";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const metadata: Metadata = { title: "How it’s built" };

const specs = [
  {
    part: "Motors",
    detail: "5",
    text: "Servos that turn half a circle, one for each face except yellow",
  },
  {
    part: "Stops",
    detail: "0° 90° 180°",
    text: "Quarter turns only, so each motor has three positions",
  },
  { part: "Brain", detail: "ESP32", text: "Receives the list of motor steps" },
  {
    part: "Power",
    detail: "12 V to 5 V",
    text: "A converter feeds the servos",
  },
  {
    part: "Frame",
    detail: "3D printed",
    text: "Base, deck, lever ring, four arms and five couplers",
  },
];

const questions = [
  {
    question: "Why is there no motor on top?",
    answer:
      "It would block the cube from going in. Leaving the top open means a simpler robot and a harder puzzle for the solver.",
  },
  {
    question: "Why can’t a motor just keep turning?",
    answer:
      "A servo only turns half a circle. Once it reaches the end, the only way to go is back.",
  },
  {
    question: "Will the website control the real robot?",
    answer:
      "That’s the plan. The virtual robot and the real one follow the same list of motor steps.",
  },
];

export default function HowItsBuiltPage() {
  return (
    <>
      <section className="relative -mt-18 h-dvh px-6 md:-mt-22 md:px-16">
        {/* Robot picture */}
        <div className="absolute inset-x-0 top-0 h-2/3 overflow-hidden lg:h-full">
          <Image
            src="/images/robot-arm.webp"
            alt="the robot holding the cube"
            fill
            loading="eager"
            unoptimized
            className="object-cover lg:translate-x-[8%]"
          />
          <div className="absolute inset-y-0 left-0 hidden w-[53%] bg-linear-to-r from-background from-30% to-transparent lg:block" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background to-transparent lg:h-[28%]" />
        </div>

        {/* Title and text */}
        <div className="relative flex h-full flex-col items-start justify-end gap-6 pb-16 lg:justify-center lg:pb-0">
          <Badge
            variant="outline"
            className="h-auto rounded-lg px-2.5 py-1 text-sm font-normal"
          >
            Designed, not built yet
          </Badge>
          <h1 className="text-5xl leading-[1.05] font-bold tracking-tighter md:text-7xl">
            Five motors,
            <br /> four arms, <br /> one lever
          </h1>
          <p className="max-w-110 text-muted-foreground">
            Four arms hold the cube from the sides and a fifth motor turns it from
            below. The top stays open, so you can drop the cube straight in.
          </p>
        </div>
      </section>

      {/* Blueprint */}
      <Blueprint />

      {/* Each arm grips one centre */}
      <section className="flex flex-col gap-8 px-6 py-16 md:px-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex max-w-120 flex-col gap-4">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Each arm grips
            <br /> one centre
          </h2>
          <p className="text-muted-foreground">
            The centre of a face never moves, it only spins. A square coupler
            fits over it, so when the servo turns, the whole face turns with it.
          </p>
        </div>
        <div className="relative aspect-18/13 overflow-hidden rounded-3xl lg:w-[55%]">
          <Image
            src="/images/robot-solving.webp"
            alt="the robot turning one side of the cube"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      </section>

      {/* One lever opens all four arms */}
      <section className="flex flex-col gap-8 px-6 py-16 md:px-16 lg:flex-row-reverse lg:items-center lg:justify-between">
        <div className="flex max-w-120 flex-col gap-4">
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            One lever opens
            <br /> all four arms
          </h2>
          <p className="text-muted-foreground">
            The arms sit on rails above a slotted ring. Turn the lever 60
            degrees and every arm slides back 10 mm, just enough to lift the
            cube out.
          </p>
        </div>
        <div className="relative aspect-18/13 overflow-hidden rounded-3xl lg:w-[55%]">
          <Image
            src="/images/robot-lever.webp"
            alt="the lever at the front of the robot"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
      </section>

      {/* What's inside */}
      <section className="flex flex-col gap-8 px-6 pt-16 pb-16 md:px-16 lg:flex-row lg:justify-between lg:pt-32">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          What’s inside
        </h2>
        <div className="lg:w-[56%]">
          <Table className="text-base">
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="h-auto w-[16%] py-3 pl-0 font-normal text-muted-foreground">
                  Part
                </TableHead>
                <TableHead className="h-auto w-[22%] py-3 font-normal text-muted-foreground">
                  Detail
                </TableHead>
                <TableHead className="h-auto py-3 pr-0 font-normal text-muted-foreground">
                  What it does
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="[&_tr:last-child]:border-b">
              {specs.map((spec) => (
                <TableRow key={spec.part} className="hover:bg-transparent">
                  <TableCell className="py-3.5 pl-0 align-top">
                    {spec.part}
                  </TableCell>
                  <TableCell className="py-3.5 align-top font-mono text-sm leading-6 text-muted-foreground">
                    {spec.detail}
                  </TableCell>
                  <TableCell className="py-3.5 pr-0 align-top whitespace-normal text-muted-foreground">
                    {spec.text}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      {/* Good questions */}
      <section className="flex flex-col gap-8 px-6 pt-16 pb-32 md:px-16 lg:flex-row lg:justify-between">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Good questions
        </h2>
        <Accordion
          type="single"
          collapsible
          defaultValue={questions[0].question}
          className="lg:w-[56%]"
        >
          {questions.map(({ question, answer }) => (
            <AccordionItem
              key={question}
              value={question}
              className="border-b"
            >
              <AccordionTrigger className="py-4 text-base">
                {question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base text-muted-foreground">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
