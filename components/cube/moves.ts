import { blankColor, faceColors, type Face } from "./colors";

// The rules of the cube. Nothing here draws anything: it only works out
// where every box and every colour ends up after a move.

export type Vector = [number, number, number];
export type Colors = Record<Face, string>;
export type Box = { position: Vector; colors: Colors };
export type Move = { face: Face; reverse: boolean };

// boxes: the cube as it is now.
// queue: the moves still waiting to be turned.
// history: the moves made since the cube was solved. Empty if we don't know them.
export type CubeState = { boxes: Box[]; queue: Move[]; history: Move[] };

// Which way each face points, as [x, y, z].
export const directions: Record<Face, Vector> = {
  right: [1, 0, 0],
  left: [-1, 0, 0],
  up: [0, 1, 0],
  down: [0, -1, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
};
export const faces = Object.keys(directions) as Face[];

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

// The centre of a side is the only box with two zeros in its position.
// Centres never move, so they always keep their own colour.
export function isCentre(box: Box) {
  return box.position.filter((number) => number === 0).length === 2;
}

// An empty cube, ready to paint: every sticker is black except the six centres.
export const blankBoxes: Box[] = solvedBoxes.map((box) => {
  if (isCentre(box)) return box;

  const colors = { ...box.colors };
  for (const face of faces) colors[face] = blankColor;
  return { ...box, colors };
});

// Returns the 27 boxes with one sticker painted.
export function paintSticker(
  boxes: Box[],
  target: Box,
  face: Face,
  color: string,
): Box[] {
  return boxes.map((box) =>
    box.position === target.position
      ? { ...box, colors: { ...box.colors, [face]: color } }
      : box,
  );
}

// How many stickers have this colour? Only stickers you can paint are counted.
export function countStickers(boxes: Box[], color: string) {
  let count = 0;
  for (const box of boxes) {
    if (isCentre(box)) continue;
    for (const face of faces) {
      if (isOnFace(box, face) && box.colors[face] === color) count += 1;
    }
  }
  return count;
}

// A list of random moves. The same side never comes twice in a row,
// because that would only be one bigger turn.
export function randomMoves(amount: number): Move[] {
  const moves: Move[] = [];
  while (moves.length < amount) {
    const face = faces[Math.floor(Math.random() * faces.length)];
    if (face === moves.at(-1)?.face) continue;
    moves.push({ face, reverse: Math.random() < 0.5 });
  }
  return moves;
}

// The way back: the last move first, and every move the other way round.
export function reverseMoves(moves: Move[]): Move[] {
  return moves
    .map((move) => ({ ...move, reverse: !move.reverse }))
    .reverse();
}

// Turns the first move in the queue, and remembers it in the history.
export function finishMove(cube: CubeState): CubeState {
  const [move, ...queue] = cube.queue;
  const last = cube.history.at(-1);

  // A move that undoes the last one takes it out of the history again.
  // That's why the history is empty when the cube is solved.
  const undoesLast = last?.face === move.face && last.reverse !== move.reverse;
  const history = undoesLast
    ? cube.history.slice(0, -1)
    : [...cube.history, move];

  return { boxes: applyMove(cube.boxes, move), queue, history };
}
