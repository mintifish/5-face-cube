import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Face } from "./colors";

const views: { face: Face; label: string }[] = [
  { face: "up", label: "Top" },
  { face: "front", label: "Front" },
  { face: "right", label: "Right" },
  { face: "back", label: "Back" },
  { face: "left", label: "Left" },
  { face: "down", label: "Bottom" },
];

// The little menu under the cube. value is "" when no view is picked.
export function ViewMenu({
  value,
  onPick,
}: {
  value: Face | "";
  onPick: (face: Face) => void;
}) {
  return (
    <ToggleGroup
      type="single"
      size="sm"
      spacing={1}
      aria-label="Side to look at"
      value={value}
      className="absolute bottom-2 left-1/2 w-[calc(100%-1rem)] -translate-x-1/2 rounded-[10px] border bg-card p-1 sm:bottom-4 sm:w-fit"
    >
      {views.map((view) => (
        <ToggleGroupItem
          key={view.face}
          value={view.face}
          onClick={() => onPick(view.face)}
          // Bigger on phones, so it's easy to hit with a thumb.
          className="h-10 flex-auto rounded-[6px] px-0 text-muted-foreground data-[state=on]:text-foreground sm:h-7 sm:flex-none sm:px-3"
        >
          {view.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
