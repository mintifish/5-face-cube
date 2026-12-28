import { faceColors } from "./colors";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

type Vector = [number, number, number];

//makes al 27 positions
const positions: Vector[] = [];
for (const x of [-1, 0, 1]) {
  for (const y of [-1, 0, 1]) {
    for (const z of [-1, 0, 1]) {
      positions.push([x, y, z]);
    }
  }
}

//Right positions
const positionsRight = positions.filter(([x]) => x === 1);
const positionsRest = positions.filter(([x]) => x !== 1);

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
function Cubie({ position }: { position: Vector }) {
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
          color={faceColors.right}
        />
      )}
      {x === -1 && (
        <Sticker
          position={[-0.48, 0, 0]}
          size={[0.02, 0.8, 0.8]}
          color={faceColors.left}
        />
      )}

      {/* y: up and down */}
      {y === 1 && (
        <Sticker
          position={[0, 0.48, 0]}
          size={[0.8, 0.02, 0.8]}
          color={faceColors.up}
        />
      )}
      {y === -1 && (
        <Sticker
          position={[0, -0.48, 0]}
          size={[0.8, 0.02, 0.8]}
          color={faceColors.down}
        />
      )}

      {/* z: front and back */}
      {z === 1 && (
        <Sticker
          position={[0, 0, 0.48]}
          size={[0.8, 0.8, 0.02]}
          color={faceColors.front}
        />
      )}
      {z === -1 && (
        <Sticker
          position={[0, 0, -0.48]}
          size={[0.8, 0.8, 0.02]}
          color={faceColors.back}
        />
      )}
    </group>
  );
}

export function Cube() {
  const rightSide = useRef<Group>(null);
  const progress = useRef(0);

  useFrame((state, delta) => {
    if (!rightSide.current) return;

    progress.current = Math.min(progress.current + delta / 0.4, 1);

    // Speed curve: slow start, fast middle, slow end.
    const t = progress.current;
    const eased = t * t * (3 - 2 * t);

    rightSide.current.rotation.x = (-Math.PI / 2) * eased;
  });

  return (
    <group>
      {positionsRest.map((position) => (
        <Cubie key={position.join(",")} position={position} />
      ))}

      <group ref={rightSide}>
        {positionsRight.map((position) => (
          <Cubie key={position.join(",")} position={position} />
        ))}
      </group>
    </group>
  );
}
