import { Environment, Lightformer } from "@react-three/drei";

export function CubeLights() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} />

      <Environment resolution={256}>
        <Lightformer position={[0, 6, 0]} scale={[8, 8, 1]} intensity={1} />
        <Lightformer position={[0, -6, 0]} scale={[8, 8, 1]} intensity={1} />
        <Lightformer position={[-4, 2, 6]} scale={[5, 5, 1]} intensity={1} />
        <Lightformer position={[7, 2, 0]} scale={[5, 5, 1]} intensity={1} />
        <Lightformer position={[-7, 2, 0]} scale={[5, 5, 1]} intensity={1} />
        <Lightformer position={[4, 2, -6]} scale={[5, 5, 1]} intensity={1} />
      </Environment>
    </>
  );
}
