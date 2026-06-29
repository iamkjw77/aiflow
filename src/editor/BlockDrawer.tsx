"use client";

import { blockRegistry } from "@/nodes/registry";
import { useEditorStore } from "./store";

export function BlockDrawer() {
  const addNode = useEditorStore((s) => s.addNode);

  function handleAdd(type: (typeof blockRegistry)[number]["type"]) {
    const x = 100 + Math.random() * 200;
    const y = 100 + Math.random() * 200;
    addNode(type, { x, y });
  }

  return (
    <div className="w-56 border-r border-zinc-200 bg-zinc-50 p-4 flex flex-col gap-2">
      <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
        블록
      </h2>
      {blockRegistry.map((block) => (
        <button
          key={block.type}
          onClick={() => handleAdd(block.type)}
          className="flex flex-col items-start rounded-md border border-zinc-200 bg-white px-3 py-2 text-left hover:border-blue-400 hover:bg-blue-50 transition-colors"
        >
          <span className="text-sm font-medium text-zinc-800">
            {block.label}
          </span>
          <span className="text-xs text-zinc-400">{block.description}</span>
        </button>
      ))}
    </div>
  );
}
