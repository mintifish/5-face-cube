// The six sticker colours, by the face they belong to on a solved cube.
// Held the way the robot holds it: yellow on top, green facing you.
export const faceColors = {
  up: "#f7d417",
  down: "#f6f5f0",
  front: "#17a352",
  back: "#1b63d6",
  right: "#ff7d1c",
  left: "#d5222e",
} as const;

export type Face = keyof typeof faceColors;

// A sticker that nobody has painted yet.
export const blankColor = "#2a2a2e";
