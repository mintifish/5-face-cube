"use client";

import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { faceColors } from "./colors";
import { Progress } from "@/components/ui/progress";

const paints = [
  { name: "White", color: faceColors.down },
  { name: "Yellow", color: faceColors.up },
  { name: "Green", color: faceColors.front },
  { name: "Blue", color: faceColors.back },
  { name: "Red", color: faceColors.left },
  { name: "Orange", color: faceColors.right },
];

export function PaintPanel() {
  const painted = 13;
  const [selected, setSelected] = useState("White");

  return (
    <div className="flex w-full flex-col gap-6 lg:w-88">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-medium">Paint your cube</h2>
        <p className="text-sm text-muted-foreground">
          Hold it with yellow on top and green facing you. Pick a colour, then
          drag across the stickers.
        </p>
      </div>

      <ToggleGroup
        type="single"
        variant="outline"
        spacing={4}
        aria-label="Colour to paint with"
        value={selected}
        // Clicking the selected colour again sends "", so we keep the old one.
        onValueChange={(name) => name && setSelected(name)}
        className="grid w-full grid-cols-2"
      >
        {paints.map((paint) => (
          <ToggleGroupItem
            key={paint.name}
            value={paint.name}
            className="h-auto justify-start gap-3 rounded-[16px] p-2 text-left data-[state=on]:border-foreground"
          >
            <span
              className="size-10 rounded-lg"
              style={{ backgroundColor: paint.color }}
            />
            <span className="flex flex-col">
              <span>{paint.name}</span>
              <span className="font-normal text-muted-foreground">8 left</span>
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-muted-foreground">
          <span>Stickers painted</span>
          <span>{painted} of 48</span>
        </div>
        <Progress value={(painted / 48) * 100} />
      </div>
    </div>
  );
}
