import { useFrame } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  type Dispatch,
  type SetStateAction,
} from "react";
import { ExtrudeGeometry, Quaternion, Shape, Vector3, type Group } from "three";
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
} from "./moves";

// Settings
const TURN_TIME = 0.4;
const FAST_TURN_TIME = 0.15;

const keysEnabled = false;

const keys: Record<string, Face> = {
  r: "right",
  l: "left",
  u: "up",
  d: "down",
  f: "front",
  b: "back",
};

// Shapes
const boxShape = new RoundedBoxGeometry(0.99, 0.99, 0.99, 5, 0.106);
const stickerShape = makeStickerShape(0.415, 0.092);

function makeStickerShape(half: number, radius: number) {
  const inner = half - radius;
  const square = new Shape();
  square.absarc(inner, -inner, radius, -Math.PI / 2, 0);
  square.absarc(inner, inner, radius, 0, Math.PI / 2);
  square.absarc(-inner, inner, radius, Math.PI / 2, Math.PI);
  square.absarc(-inner, -inner, radius, Math.PI, Math.PI * 1.5);

  return new ExtrudeGeometry(square, {
    depth: 0.023,
    curveSegments: 10,
    bevelSize: 0.0115,
    bevelThickness: 0.0115,
    bevelSegments: 3,
  });
}

const stickerTurns = Object.fromEntries(
  faces.map((face) => [
    face,
    new Quaternion().setFromUnitVectors(
      new Vector3(0, 0, 1),
      new Vector3(...directions[face]),
    ),
  ]),
) as Record<Face, Quaternion>;

// Sticker
function Sticker({
  face,
  color,
  onPress,
  onDrag,
}: {
  face: Face;
  color: string;
  onPress?: () => void;
  onDrag?: () => void;
}) {
  const [x, y, z] = directions[face];

  return (
    <mesh
      geometry={stickerShape}
      position={[x * 0.494, y * 0.494, z * 0.494]}
      quaternion={stickerTurns[face]}
      onPointerDown={onPress}
      onPointerMove={onDrag}
    >
      <meshPhysicalMaterial
        color={color}
        roughness={0.26}
        specularIntensity={0.5}
      />
    </mesh>
  );
}

// Small box
export function Cubie({
  box,
  painting = false,
  onPaint,
}: {
  box: Box;
  painting?: boolean;
  onPaint?: (box: Box, face: Face) => void;
}) {
  const outsideFaces = faces.filter((face) => isOnFace(box, face));

  return (
    <group position={box.position}>
      <mesh geometry={boxShape}>
        <meshPhysicalMaterial
          color="#0a0a0b"
          roughness={0.3}
          specularIntensity={0.4}
        />
      </mesh>

      {outsideFaces.map((face) => (
        <Sticker
          key={face}
          face={face}
          color={box.colors[face]}
          onPress={onPaint && (() => onPaint(box, face))}
          onDrag={onPaint && (() => painting && onPaint(box, face))}
        />
      ))}
    </group>
  );
}

// Whole cube
export function Cube({
  cube,
  setCube,
  selected,
  painting,
  setPainting,
}: {
  cube: CubeState;
  setCube: Dispatch<SetStateAction<CubeState>>;
  selected: string;
  painting: boolean;
  setPainting: (painting: boolean) => void;
}) {
  const move = cube.queue[0];

  const turningSide = useRef<Group>(null);
  const progress = useRef(0);

  // Keyboard
  useEffect(() => {
    if (!keysEnabled) return;
    function handleKeyDown(event: KeyboardEvent) {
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

  // Painting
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
    if (move || isCentre(box) || box.colors[face] === selected) return;

    setCube((cube) => ({
      ...cube,
      boxes: paintSticker(cube.boxes, box, face, selected),
      history: [],
    }));
  }

  // Turning
  useLayoutEffect(() => {
    progress.current = 0;
    turningSide.current?.rotation.set(0, 0, 0);
  }, [move]);

  useFrame((state, delta) => {
    if (!turningSide.current || !move) return;
    if (progress.current === 1) return;

    const turnTime = cube.queue.length > 1 ? FAST_TURN_TIME : TURN_TIME;
    progress.current = Math.min(progress.current + delta / turnTime, 1);

    const t = progress.current;
    const eased = t * t * (3 - 2 * t);

    const angle = turnDirection(move) * (Math.PI / 2) * eased;
    const axis = (["x", "y", "z"] as const)[axisOf(move.face)];
    turningSide.current.rotation[axis] = angle;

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
