import { faceColors, type Face } from "./colors";

// The rules of the cube. Nothing here draws anything: it only works out
// where every box and every colour ends up after a move.

export type Vector = [number, number, number];
export type Colors = Record<Face, string>;
export type Box = { position: Vector; colors: Colors };
export type Move = { face: Face; reverse: boolean };

// Which way each face points, as [x, y, z].
const directions: Record<Face, Vector> = {
  right: [1, 0, 0],
  left: [-1, 0, 0],
  up: [0, 1, 0],
  down: [0, -1, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
};
const faces = Object.keys(directions) as Face[];

// A solved cube: 27 boxes that all start with the same colours.
export const solvedBoxes: Box[] = [];
for (const x of [-1, 0, 1]) {
  for (const y of [-1, 0, 1]) {
    for (const z of [-1, 0, 1]) {
      solvedBoxes.push({ position: [x, y, z], colors: faceColors });
    }
  }
}

// The line a face turns around: 0 = x, 1 = y, 2 = z.
export function axisOf(face: Face) {
  return directions[face].findIndex((number) => number !== 0);
}

// Is this box part of the side that turns?
export function isOnFace(box: Box, face: Face) {
  const axis = axisOf(face);
  return box.position[axis] === directions[face][axis];
}

// Which way to rotate: 1 or -1. Clockwise is always seen from outside the cube,
// so opposite faces rotate in opposite directions.
export function turnDirection(move: Move) {
  const side = directions[move.face][axisOf(move.face)];
  return move.reverse ? side : -side;
}

// Rotates a point a quarter turn around one axis. The number on that axis stays,
// the other two swap places and one of them changes sign.
function rotate(vector: Vector, axis: number, direction: number) {
  const a = (axis + 1) % 3;
  const b = (axis + 2) % 3;

  const result: Vector = [...vector];
  result[a] = -direction * vector[b];
  result[b] = direction * vector[a];
  return result;
}

// Which face points this way?
function faceAt(direction: Vector) {
  return faces.find((face) =>
    directions[face].every((number, i) => number === direction[i]),
  )!;
}

// Returns the 27 boxes as they are after the move.
export function applyMove(boxes: Box[], move: Move): Box[] {
  const axis = axisOf(move.face);
  const direction = turnDirection(move);

  return boxes.map((box) => {
    if (!isOnFace(box, move.face)) return box;

    // Every colour moves to the face it points at after the turn.
    const colors = { ...box.colors };
    for (const face of faces) {
      const newFace = faceAt(rotate(directions[face], axis, direction));
      colors[newFace] = box.colors[face];
    }

    return { position: rotate(box.position, axis, direction), colors };
  });
}
