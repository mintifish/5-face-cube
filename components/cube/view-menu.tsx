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
      className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-[10px] border bg-card p-1"
    >
      {views.map((view) => (
        <ToggleGroupItem
          key={view.face}
          value={view.face}
          onClick={() => onPick(view.face)}
          className="rounded-[6px] px-2 text-muted-foreground data-[state=on]:text-foreground sm:px-3"
        >
          {view.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
