import { ArrowRightIcon, ShuffleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { blankColor, faceColors } from "./colors";
import { Progress } from "@/components/ui/progress";
import { countStickers, type Box } from "./moves";

const paints = [
  { name: "White", color: faceColors.down },
  { name: "Yellow", color: faceColors.up },
  { name: "Green", color: faceColors.front },
  { name: "Blue", color: faceColors.back },
  { name: "Red", color: faceColors.left },
  { name: "Orange", color: faceColors.right },
];

// 8 of each colour, not 9: the centres are already there.
function leftText(left: number) {
  return left < 0 ? `${-left} too many` : `${left} left`;
}

export function PaintPanel({
  boxes,
  selected,
  onSelect,
  canSolve,
  onSolve,
  onScramble,
  onClear,
}: {
  boxes: Box[];
  selected: string;
  onSelect: (color: string) => void;
  canSolve: boolean;
  onSolve: () => void;
  onScramble: () => void;
  onClear: () => void;
}) {
  const painted = 48 - countStickers(boxes, blankColor);

  return (
    <div className="flex w-full flex-col gap-6 lg:w-88">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold">Paint your cube</h2>
        <p className="text-sm text-muted-foreground">
          Hold it with yellow on top and green facing you. Pick a colour, then
          drag across the stickers.
        </p>
      </div>

      {/* Phones: one row of colours with a number below. Wider: two columns with names. */}
      <ToggleGroup
        type="single"
        variant="outline"
        spacing={4}
        aria-label="Colour to paint with"
        value={selected}
        // Clicking the selected colour again sends "", so we keep the old one.
        onValueChange={(color) => color && onSelect(color)}
        className="grid w-full grid-cols-6 gap-2 sm:grid-cols-2 sm:gap-4"
      >
        {paints.map((paint) => (
          <ToggleGroupItem
            key={paint.name}
            value={paint.color}
            className="h-auto min-w-0 flex-col gap-1 rounded-[12px] p-1 text-left data-[state=on]:border-foreground sm:flex-row sm:justify-start sm:gap-3 sm:rounded-[16px] sm:p-2"
          >
            <span
              className="aspect-square w-full rounded-lg sm:size-10"
              style={{ backgroundColor: paint.color }}
            />
            <span aria-hidden className="text-muted-foreground sm:hidden">
              {8 - countStickers(boxes, paint.color)}
            </span>
            <span className="flex flex-col max-sm:sr-only">
              <span>{paint.name}</span>
              <span className="font-normal text-muted-foreground">
                {leftText(8 - countStickers(boxes, paint.color))}
              </span>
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

      <div className="flex flex-col gap-3">
        <Button size="lg" disabled={!canSolve} onClick={onSolve}>
          Solve
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <div className="flex gap-3">
          <Button variant="outline" className="flex-1" onClick={onScramble}>
            Scramble for me
            <ShuffleIcon data-icon="inline-end" />
          </Button>
          <Button variant="ghost" onClick={onClear}>
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
}
