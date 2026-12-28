import { faceColors } from "./colors";

type Vector = [number, number, number];

// One coloured sticker: a very thin box.
function Sticker({ position, size, color }: { position: Vector; size: Vector; color: string }) {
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
      {x === 1 && <Sticker position={[0.48, 0, 0]} size={[0.02, 0.8, 0.8]} color={faceColors.right} />}
      {x === -1 && <Sticker position={[-0.48, 0, 0]} size={[0.02, 0.8, 0.8]} color={faceColors.left} />}

      {/* y: up and down */}
      {y === 1 && <Sticker position={[0, 0.48, 0]} size={[0.8, 0.02, 0.8]} color={faceColors.up} />}
      {y === -1 && <Sticker position={[0, -0.48, 0]} size={[0.8, 0.02, 0.8]} color={faceColors.down} />}

      {/* z: front and back */}
      {z === 1 && <Sticker position={[0, 0, 0.48]} size={[0.8, 0.8, 0.02]} color={faceColors.front} />}
      {z === -1 && <Sticker position={[0, 0, -0.48]} size={[0.8, 0.8, 0.02]} color={faceColors.back} />}
    </group>
  );
}

export function Cube() {
  return (
    <group>
      {[-1, 0, 1].map((z) =>
        [-1, 0, 1].map((y) =>
          [-1, 0, 1].map((x) => (
            <Cubie key={x + "" + y + "" + z} position={[x, y, z]} />
          )),
        ),
      )}
    </group>
  );
}
