import { blankColor, faceColors, type Face } from "./colors";

// Types
export type Vector = [number, number, number];
export type Colors = Record<Face, string>;
export type Box = { position: Vector; colors: Colors };
export type Move = { face: Face; reverse: boolean };

export type CubeState = { boxes: Box[]; queue: Move[]; history: Move[] };

// Faces
export const directions: Record<Face, Vector> = {
  right: [1, 0, 0],
  left: [-1, 0, 0],
  up: [0, 1, 0],
  down: [0, -1, 0],
  front: [0, 0, 1],
  back: [0, 0, -1],
};
export const faces = Object.keys(directions) as Face[];

// Solved cube
export const solvedBoxes: Box[] = [];
for (const x of [-1, 0, 1]) {
  for (const y of [-1, 0, 1]) {
    for (const z of [-1, 0, 1]) {
      solvedBoxes.push({ position: [x, y, z], colors: faceColors });
    }
  }
}

// Turning
export function axisOf(face: Face) {
  return directions[face].findIndex((number) => number !== 0);
}

export function isOnFace(box: Box, face: Face) {
  const axis = axisOf(face);
  return box.position[axis] === directions[face][axis];
}

export function turnDirection(move: Move) {
  const side = directions[move.face][axisOf(move.face)];
  return move.reverse ? side : -side;
}

function rotate(vector: Vector, axis: number, direction: number) {
  const a = (axis + 1) % 3;
  const b = (axis + 2) % 3;

  const result: Vector = [...vector];
  result[a] = -direction * vector[b];
  result[b] = direction * vector[a];
  return result;
}

function faceAt(direction: Vector) {
  return faces.find((face) =>
    directions[face].every((number, i) => number === direction[i]),
  )!;
}

export function applyMove(boxes: Box[], move: Move): Box[] {
  const axis = axisOf(move.face);
  const direction = turnDirection(move);

  return boxes.map((box) => {
    if (!isOnFace(box, move.face)) return box;

    const colors = { ...box.colors };
    for (const face of faces) {
      const newFace = faceAt(rotate(directions[face], axis, direction));
      colors[newFace] = box.colors[face];
    }

    return { position: rotate(box.position, axis, direction), colors };
  });
}

// Painting
export function isCentre(box: Box) {
  return box.position.filter((number) => number === 0).length === 2;
}

export const blankBoxes: Box[] = solvedBoxes.map((box) => {
  if (isCentre(box)) return box;

  const colors = { ...box.colors };
  for (const face of faces) colors[face] = blankColor;
  return { ...box, colors };
});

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

// Scrambling and solving
export function randomMoves(amount: number): Move[] {
  const moves: Move[] = [];
  while (moves.length < amount) {
    const face = faces[Math.floor(Math.random() * faces.length)];
    if (face === moves.at(-1)?.face) continue;
    moves.push({ face, reverse: Math.random() < 0.5 });
  }
  return moves;
}

export function reverseMoves(moves: Move[]): Move[] {
  return moves
    .map((move) => ({ ...move, reverse: !move.reverse }))
    .reverse();
}

export function finishMove(cube: CubeState): CubeState {
  const [move, ...queue] = cube.queue;
  const last = cube.history.at(-1);

  const undoesLast = last?.face === move.face && last.reverse !== move.reverse;
  const history = undoesLast
    ? cube.history.slice(0, -1)
    : [...cube.history, move];

  return { boxes: applyMove(cube.boxes, move), queue, history };
}
