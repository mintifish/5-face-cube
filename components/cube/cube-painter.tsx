"use client";

import { useState } from "react";
import { faceColors } from "./colors";
import { CubeScene } from "./cube-scene";
import {
  blankBoxes,
  randomMoves,
  reverseMoves,
  solvedBoxes,
  type CubeState,
} from "./moves";
import { PaintPanel } from "./paint-panel";

export function CubePainter() {
  const [cube, setCube] = useState<CubeState>({
    boxes: blankBoxes,
    queue: [],
    history: [],
  });
  const [selected, setSelected] = useState<string>(faceColors.down);

  function clear() {
    setCube({ boxes: blankBoxes, queue: [], history: [] });
  }

  function scramble() {
    setCube({ boxes: solvedBoxes, queue: randomMoves(20), history: [] });
  }

  const canSolve = cube.history.length > 0 && cube.queue.length === 0;
  function solve() {
    setCube((cube) => ({ ...cube, queue: reverseMoves(cube.history) }));
  }

  return (
    <>
      {/* Cube */}
      <div className="relative min-h-88 flex-1 md:min-h-96 overflow-hidden rounded-3xl border bg-card">
        <CubeScene cube={cube} setCube={setCube} selected={selected} />
      </div>
      {/* Paint panel */}
      <PaintPanel
        boxes={cube.boxes}
        selected={selected}
        onSelect={setSelected}
        canSolve={canSolve}
        onSolve={solve}
        onScramble={scramble}
        onClear={clear}
      />
    </>
  );
}
