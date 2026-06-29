"use client";

import { ReactFlowProvider } from "@xyflow/react";
import { Canvas } from "./Canvas";
import { BlockDrawer } from "./BlockDrawer";
import { ConfigPanel } from "./ConfigPanel";

export function Editor() {
  return (
    <ReactFlowProvider>
      <div className="flex h-screen w-screen">
        <BlockDrawer />
        <Canvas />
        <ConfigPanel />
      </div>
    </ReactFlowProvider>
  );
}
