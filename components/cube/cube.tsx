import { useFrame } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Group } from "three";
import type { Face } from "./colors";
import {
  applyMove,
  axisOf,
  isOnFace,
  solvedBoxes,
  turnDirection,
  type Box,
  type Move,
  type Vector,
} from "./moves";

// How long one turn takes, in seconds.
const TURN_TIME = 0.4;

// Which key turns which side. Hold Shift to turn it the other way.
const keys: Record<string, Face> = {
  r: "right",
  l: "left",
  u: "up",
  d: "down",
  f: "front",
  b: "back",
};

// One coloured sticker: a very thin box.
function Sticker({
  position,
  size,
  color,
}: {
  position: Vector;
  size: Vector;
  color: string;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}

// One of the 27 small boxes. It only gets stickers on the sides that face outwards.
function Cubie({ position, colors }: Box) {
  const [x, y, z] = position;

  return (
    <group position={position}>
      <mesh>
        <boxGeometry args={[0.95, 0.95, 0.95]} />
        <meshStandardMaterial color="#0a0a0b" />
      </mesh>

      {/* x: right and left */}
      {x === 1 && (
        <Sticker
          position={[0.48, 0, 0]}
          size={[0.02, 0.8, 0.8]}
          color={colors.right}
        />
      )}
      {x === -1 && (
        <Sticker
          position={[-0.48, 0, 0]}
          size={[0.02, 0.8, 0.8]}
          color={colors.left}
        />
      )}

      {/* y: up and down */}
      {y === 1 && (
        <Sticker
          position={[0, 0.48, 0]}
          size={[0.8, 0.02, 0.8]}
          color={colors.up}
        />
      )}
      {y === -1 && (
        <Sticker
          position={[0, -0.48, 0]}
          size={[0.8, 0.02, 0.8]}
          color={colors.down}
        />
      )}

      {/* z: front and back */}
      {z === 1 && (
        <Sticker
          position={[0, 0, 0.48]}
          size={[0.8, 0.8, 0.02]}
          color={colors.front}
        />
      )}
      {z === -1 && (
        <Sticker
          position={[0, 0, -0.48]}
          size={[0.8, 0.8, 0.02]}
          color={colors.back}
        />
      )}
    </group>
  );
}

export function Cube() {
  // boxes: the cube as it is now. queue: the moves still waiting to be turned.
  const [cube, setCube] = useState({
    boxes: solvedBoxes,
    queue: [] as Move[],
  });
  const move = cube.queue[0];

  const turningSide = useRef<Group>(null);
  const progress = useRef(0);
  const keysEnabled = false;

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
  }, []);

  // When the next move begins, start again from 0, before anything is drawn.
  useLayoutEffect(() => {
    progress.current = 0;
    turningSide.current?.rotation.set(0, 0, 0);
  }, [move]);

  useFrame((state, delta) => {
    if (!turningSide.current || !move) return;
    if (progress.current === 1) return;

    progress.current = Math.min(progress.current + delta / TURN_TIME, 1);

    // Speed curve: slow start, fast middle, slow end.
    const t = progress.current;
    const eased = t * t * (3 - 2 * t);

    const angle = turnDirection(move) * (Math.PI / 2) * eased;
    const axis = (["x", "y", "z"] as const)[axisOf(move.face)];
    turningSide.current.rotation[axis] = angle;

    // Finished: save the new colours and take this move out of the queue.
    if (t === 1) {
      setCube((cube) => ({
        boxes: applyMove(cube.boxes, move),
        queue: cube.queue.slice(1),
      }));
    }
  });

  const turningBoxes = cube.boxes.filter(
    (box) => move && isOnFace(box, move.face),
  );
  const restBoxes = cube.boxes.filter((box) => !turningBoxes.includes(box));

  return (
    <group>
      {restBoxes.map((box) => (
        <Cubie key={box.position.join(",")} {...box} />
      ))}

      <group ref={turningSide}>
        {turningBoxes.map((box) => (
          <Cubie key={box.position.join(",")} {...box} />
        ))}
      </group>
    </group>
  );
}
