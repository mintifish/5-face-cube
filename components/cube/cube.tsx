import { useFrame } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { Group } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { Face } from "./colors";
import {
  axisOf,
  directions,
  faces,
  finishMove,
  isCentre,
  isOnFace,
  paintSticker,
  turnDirection,
  type Box,
  type CubeState,
  type Vector,
} from "./moves";

// How long one turn takes, in seconds. Faster while more moves are waiting.
const TURN_TIME = 0.4;
const FAST_TURN_TIME = 0.15;

// Set to true to turn the cube with the keyboard.
const keysEnabled = false;

// Which key turns which side. Hold Shift to turn it the other way.
const keys: Record<string, Face> = {
  r: "right",
  l: "left",
  u: "up",
  d: "down",
  f: "front",
  b: "back",
};

// Two shapes, made once and shared by the whole cube.
// The numbers are: width, height, depth, smoothness, corner radius.
const boxShape = new RoundedBoxGeometry(0.98, 0.98, 0.98, 4, 0.08);
const stickerShape = new RoundedBoxGeometry(0.94, 0.94, 0.94, 4, 0.15);

// One coloured sticker: a slightly smaller box that sticks out of the black one.
function Sticker({
  position,
  color,
  onPress,
  onDrag,
}: {
  position: Vector;
  color: string;
  onPress: () => void;
  onDrag: () => void;
}) {
  return (
    <mesh
      geometry={stickerShape}
      position={position}
      onPointerDown={onPress}
      onPointerMove={onDrag}
    >
      <meshStandardMaterial color={color} roughness={0.35} />
    </mesh>
  );
}

// One of the 27 small boxes. It only gets stickers on the sides that face outwards.
function Cubie({
  box,
  painting,
  onPaint,
}: {
  box: Box;
  painting: boolean;
  onPaint: (box: Box, face: Face) => void;
}) {
  const outsideFaces = faces.filter((face) => isOnFace(box, face));

  return (
    <group position={box.position}>
      <mesh geometry={boxShape}>
        <meshStandardMaterial color="#0a0a0b" roughness={0.3} />
      </mesh>

      {outsideFaces.map((face) => {
        // Push the sticker a little towards the side it belongs to.
        const [x, y, z] = directions[face];

        return (
          <Sticker
            key={face}
            position={[x * 0.05, y * 0.05, z * 0.05]}
            color={box.colors[face]}
            onPress={() => onPaint(box, face)}
            onDrag={() => painting && onPaint(box, face)}
          />
        );
      })}
    </group>
  );
}

export function Cube({
  cube,
  setCube,
  selected,
  painting,
  setPainting,
}: {
  cube: CubeState;
  setCube: Dispatch<SetStateAction<CubeState>>;
  selected: string; // the colour to paint with
  painting: boolean; // true while the pointer is held down on the cube
  setPainting: (painting: boolean) => void;
}) {
  const move = cube.queue[0];

  const turningSide = useRef<Group>(null);
  const progress = useRef(0);

  // Every key press adds a move to the end of the queue.
  useEffect(() => {
    if (!keysEnabled) return;
    function handleKeyDown(event: KeyboardEvent) {
      // Leave browser shortcuts such as Cmd+R alone, and ignore a held-down key.
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat)
        return;

      const face = keys[event.key.toLowerCase()];
      if (!face) return;

      const newMove = { face, reverse: event.shiftKey };
      setCube((cube) => ({ ...cube, queue: [...cube.queue, newMove] }));
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setCube]);

  // Letting go anywhere on the page stops the painting.
  useEffect(() => {
    const stop = () => setPainting(false);

    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [setPainting]);

  function paint(box: Box, face: Face) {
    // Not while a side is turning, not on a centre, and not if it already has this colour.
    if (move || isCentre(box) || box.colors[face] === selected) return;

    setCube((cube) => ({
      ...cube,
      boxes: paintSticker(cube.boxes, box, face, selected),
      history: [], // it's a different cube now, so the old moves don't fit
    }));
  }

  // When the next move begins, start again from 0, before anything is drawn.
  useLayoutEffect(() => {
    progress.current = 0;
    turningSide.current?.rotation.set(0, 0, 0);
  }, [move]);

  useFrame((state, delta) => {
    if (!turningSide.current || !move) return;
    if (progress.current === 1) return;

    const turnTime = cube.queue.length > 1 ? FAST_TURN_TIME : TURN_TIME;
    progress.current = Math.min(progress.current + delta / turnTime, 1);

    // Speed curve: slow start, fast middle, slow end.
    const t = progress.current;
    const eased = t * t * (3 - 2 * t);

    const angle = turnDirection(move) * (Math.PI / 2) * eased;
    const axis = (["x", "y", "z"] as const)[axisOf(move.face)];
    turningSide.current.rotation[axis] = angle;

    // Finished: save the new colours and take this move out of the queue.
    // If the queue was just replaced (Clear or Scramble), leave the new one alone.
    if (t === 1) {
      setCube((cube) => (cube.queue[0] === move ? finishMove(cube) : cube));
    }
  });

  const turningBoxes = cube.boxes.filter(
    (box) => move && isOnFace(box, move.face),
  );
  const restBoxes = cube.boxes.filter((box) => !turningBoxes.includes(box));

  const drawBox = (box: Box) => (
    <Cubie
      key={box.position.join(",")}
      box={box}
      painting={painting}
      onPaint={paint}
    />
  );

  return (
    <group
      onPointerDown={(event) => {
        // Only the front of the cube, not the stickers behind it.
        event.stopPropagation();
        setPainting(true);
      }}
      onPointerMove={(event) => event.stopPropagation()}
    >
      {restBoxes.map(drawBox)}
      <group ref={turningSide}>{turningBoxes.map(drawBox)}</group>
    </group>
  );
}
