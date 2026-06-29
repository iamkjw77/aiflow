"use client";

import { useEditorStore } from "./store";
import { InputPanel } from "@/nodes/input/Panel";

export function ConfigPanel() {
  const selectedNodeId = useEditorStore((s) => s.selectedNodeId);
  const nodes = useEditorStore((s) => s.nodes);
  const updateNodeConfig = useEditorStore((s) => s.updateNodeConfig);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="w-72 border-l border-zinc-200 bg-zinc-50 p-4 flex items-center justify-center">
        <p className="text-sm text-zinc-400">노드를 클릭해서 설정하세요</p>
      </div>
    );
  }

  const config = selectedNode.data.config;

  function handleChange(newConfig: Record<string, unknown>) {
    if (selectedNodeId) {
      updateNodeConfig(selectedNodeId, newConfig);
    }
  }

  return (
    <div className="w-72 border-l border-zinc-200 bg-white overflow-y-auto">
      <div className="border-b border-zinc-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-zinc-800">
          {selectedNode.data.type.toUpperCase()} 설정
        </h2>
        <p className="text-xs text-zinc-400 mt-0.5">ID: {selectedNode.id}</p>
      </div>
      {selectedNode.data.type === "input" && (
        <InputPanel config={config} onChange={handleChange} />
      )}
    </div>
  );
}
