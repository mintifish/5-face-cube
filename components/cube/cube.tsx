// This file is yours.
//
// Task 1: turn this one box into a 3 x 3 x 3 cube.
// A real cube is 27 small boxes, each with a position [x, y, z].

export function Cube() {
  return (
    <group>
      {[-1, 0, 1].map((z) =>
        [-1, 0, 1].map((y) =>
          [-1, 0, 1].map((x) => (
            <mesh key={x + y + z} position={[x, y, z]}>
              <boxGeometry args={[0.95, 0.95, 0.95]} />
              <meshStandardMaterial color="#17a352" />
            </mesh>
          )),
        ),
      )}
    </group>
  );
}
