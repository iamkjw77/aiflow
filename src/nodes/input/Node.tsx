"use client";

import { Handle, Position, type NodeProps } from "@xyflow/react";

export interface InputNodeData {
  value: string;
  label?: string;
  [key: string]: unknown;
}

export function InputNode({ data, selected }: NodeProps) {
  const nodeData = data as InputNodeData;
  const preview = nodeData.value
    ? nodeData.value.slice(0, 40) + (nodeData.value.length > 40 ? "…" : "")
    : "값을 입력하세요";

  return (
    <div
      className={`rounded-lg border bg-white px-4 py-3 shadow-sm min-w-[180px] ${
        selected ? "border-blue-500 ring-2 ring-blue-200" : "border-zinc-200"
      }`}
    >
      <div className="text-xs font-semibold text-blue-600 mb-1">INPUT</div>
      <div className="text-sm text-zinc-700 truncate">{preview}</div>
      <Handle type="source" position={Position.Bottom} className="!bg-blue-500" />
    </div>
  );
}
