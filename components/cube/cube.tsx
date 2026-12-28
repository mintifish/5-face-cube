// This file is yours.
//
// Task 1: turn this one box into a 3 x 3 x 3 cube.
// A real cube is 27 small boxes, each with a position [x, y, z].

export function Cube() {
  return (
    <mesh position={[0, 0, 0]}>
      <boxGeometry args={[0.95, 0.95, 0.95]} />
      <meshStandardMaterial color="#17a352" />
    </mesh>
  );
}
